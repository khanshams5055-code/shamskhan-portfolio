import datetime
from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, Request, Query
from sqlalchemy.orm import Session
from sqlalchemy import desc
from app.database import get_db
from app.models import ContactMessage, AdminUser
from app.auth import get_current_admin
from app.schemas import ContactMessageCreate, ContactMessageResponse

router = APIRouter(prefix="/messages", tags=["Contact & Messages"])

@router.post("", response_model=ContactMessageResponse)
def submit_contact_message(
    payload: ContactMessageCreate,
    request: Request,
    db: Session = Depends(get_db)
):
    client_ip = request.client.host if request.client else "unknown"

    # Anti-spam: check if more than 5 messages received from this IP in the last 10 minutes
    ten_mins_ago = datetime.datetime.utcnow() - datetime.timedelta(minutes=10)
    recent_count = db.query(ContactMessage).filter(
        ContactMessage.ip_address == client_ip,
        ContactMessage.created_at >= ten_mins_ago
    ).count()

    if recent_count >= 5:
        raise HTTPException(
            status_code=429,
            detail="Too many messages sent recently. Please wait a few minutes before sending another message."
        )

    msg = ContactMessage(
        full_name=payload.full_name.strip(),
        email=payload.email.strip().lower(),
        subject=payload.subject.strip(),
        message=payload.message.strip(),
        ip_address=client_ip,
        is_read=False
    )
    db.add(msg)
    db.commit()
    db.refresh(msg)
    return msg

@router.get("", response_model=List[ContactMessageResponse])
def get_messages(
    unread_only: bool = Query(False),
    search: Optional[str] = Query(None),
    current_admin: AdminUser = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    query = db.query(ContactMessage)
    if unread_only:
        query = query.filter(ContactMessage.is_read == False)
    
    if search:
        pattern = f"%{search}%"
        query = query.filter(
            ContactMessage.full_name.ilike(pattern) |
            ContactMessage.email.ilike(pattern) |
            ContactMessage.subject.ilike(pattern) |
            ContactMessage.message.ilike(pattern)
        )

    return query.order_by(desc(ContactMessage.created_at)).all()

@router.get("/{message_id}", response_model=ContactMessageResponse)
def get_message_detail(
    message_id: int,
    current_admin: AdminUser = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    msg = db.query(ContactMessage).filter(ContactMessage.id == message_id).first()
    if not msg:
        raise HTTPException(status_code=404, detail="Message not found")
    # Mark as read
    if not msg.is_read:
        msg.is_read = True
        db.commit()
        db.refresh(msg)
    return msg

@router.put("/{message_id}/read", response_model=ContactMessageResponse)
def toggle_read_status(
    message_id: int,
    is_read: bool = Query(True),
    current_admin: AdminUser = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    msg = db.query(ContactMessage).filter(ContactMessage.id == message_id).first()
    if not msg:
        raise HTTPException(status_code=404, detail="Message not found")
    msg.is_read = is_read
    db.commit()
    db.refresh(msg)
    return msg

@router.delete("/{message_id}")
def delete_message(
    message_id: int,
    current_admin: AdminUser = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    msg = db.query(ContactMessage).filter(ContactMessage.id == message_id).first()
    if not msg:
        raise HTTPException(status_code=404, detail="Message not found")
    db.delete(msg)
    db.commit()
    return {"message": "Message deleted successfully"}
