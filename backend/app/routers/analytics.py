from typing import List, Any
from fastapi import APIRouter, Depends, Request
from sqlalchemy.orm import Session
from sqlalchemy import func, desc
from app.database import get_db
from app.models import (
    Project, Software, SoftwareRelease, ContactMessage,
    AnalyticsEvent, AdminUser
)
from app.auth import get_current_admin
from app.schemas import DashboardStats, AnalyticsEventCreate

router = APIRouter(prefix="/analytics", tags=["Analytics & Dashboard"])

@router.post("/view")
def track_view(
    payload: AnalyticsEventCreate,
    request: Request,
    db: Session = Depends(get_db)
):
    client_ip = request.client.host if request.client else "unknown"
    user_agent = request.headers.get("user-agent", "")
    
    event = AnalyticsEvent(
        event_type=payload.event_type,
        path=payload.path,
        referrer=payload.referrer,
        user_agent=user_agent[:250] if user_agent else None,
        ip_address=client_ip
    )
    db.add(event)
    db.commit()
    return {"status": "recorded"}

@router.get("/dashboard", response_model=DashboardStats)
def get_dashboard_stats(
    current_admin: AdminUser = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    total_projects = db.query(Project).count()
    published_projects = db.query(Project).filter(Project.is_published == True).count()
    draft_projects = db.query(Project).filter(Project.is_published == False).count()
    featured_projects = db.query(Project).filter(Project.is_featured == True).count()

    total_software = db.query(Software).count()
    total_downloads = db.query(func.coalesce(func.sum(Software.total_downloads), 0)).scalar() or 0

    total_messages = db.query(ContactMessage).count()
    unread_messages = db.query(ContactMessage).filter(ContactMessage.is_read == False).count()

    total_views = db.query(AnalyticsEvent).count()
    # If analytics events are low, combine with project views
    project_views_sum = db.query(func.coalesce(func.sum(Project.views_count), 0)).scalar() or 0
    total_views = max(total_views, project_views_sum)

    # Gather recent activities
    recent_activities: List[Any] = []

    # Recent messages
    recent_msgs = db.query(ContactMessage).order_by(desc(ContactMessage.created_at)).limit(5).all()
    for m in recent_msgs:
        recent_activities.append({
            "type": "message",
            "title": f"New message from {m.full_name}",
            "subtitle": m.subject,
            "timestamp": m.created_at.isoformat(),
            "unread": not m.is_read
        })

    # Recent projects
    recent_projs = db.query(Project).order_by(desc(Project.created_at)).limit(3).all()
    for p in recent_projs:
        recent_activities.append({
            "type": "project",
            "title": f"Project: {p.title}",
            "subtitle": f"Status: {p.status} | Views: {p.views_count}",
            "timestamp": p.created_at.isoformat(),
            "status": p.status
        })

    # Sort activities by timestamp descending
    recent_activities.sort(key=lambda x: x["timestamp"], reverse=True)

    return {
        "total_projects": total_projects,
        "published_projects": published_projects,
        "draft_projects": draft_projects,
        "featured_projects": featured_projects,
        "total_software": total_software,
        "total_downloads": total_downloads,
        "total_messages": total_messages,
        "unread_messages": unread_messages,
        "total_views": total_views,
        "recent_activities": recent_activities[:10]
    }
