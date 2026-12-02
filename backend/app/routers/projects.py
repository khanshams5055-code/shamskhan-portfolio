import re
from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import or_, desc, func
from app.database import get_db
from app.models import Project, Category, ProjectImage, AdminUser
from app.auth import get_current_admin
from app.schemas import (
    ProjectCreate, ProjectUpdate, ProjectResponse, ProjectPagination,
    CategoryCreate, CategoryUpdate, CategoryResponse
)

router = APIRouter(tags=["Projects & Categories"])

def generate_slug(text: str) -> str:
    cleaned = re.sub(r"[^\w\s-]", "", text.lower()).strip()
    return re.sub(r"[-\s]+", "-", cleaned)

# ---------------- CATEGORIES ----------------

@router.get("/categories", response_model=List[CategoryResponse])
def get_categories(db: Session = Depends(get_db)):
    categories = db.query(Category).order_by(Category.sort_order.asc(), Category.name.asc()).all()
    results = []
    for cat in categories:
        count = db.query(Project).filter(Project.category_id == cat.id, Project.is_published == True).count()
        cat_data = CategoryResponse.from_orm(cat)
        cat_data.project_count = count
        results.append(cat_data)
    return results

@router.post("/categories", response_model=CategoryResponse)
def create_category(
    payload: CategoryCreate,
    current_admin: AdminUser = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    slug = payload.slug or generate_slug(payload.name)
    existing = db.query(Category).filter(or_(Category.name == payload.name, Category.slug == slug)).first()
    if existing:
        raise HTTPException(status_code=400, detail="Category with this name or slug already exists")
    
    category = Category(
        name=payload.name,
        slug=slug,
        description=payload.description,
        sort_order=payload.sort_order
    )
    db.add(category)
    db.commit()
    db.refresh(category)
    return category

@router.put("/categories/{category_id}", response_model=CategoryResponse)
def update_category(
    category_id: int,
    payload: CategoryUpdate,
    current_admin: AdminUser = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    cat = db.query(Category).filter(Category.id == category_id).first()
    if not cat:
        raise HTTPException(status_code=404, detail="Category not found")
    
    if payload.name is not None:
        cat.name = payload.name
    if payload.slug is not None:
        cat.slug = payload.slug
    if payload.description is not None:
        cat.description = payload.description
    if payload.sort_order is not None:
        cat.sort_order = payload.sort_order
    
    db.commit()
    db.refresh(cat)
    return cat

@router.delete("/categories/{category_id}")
def delete_category(
    category_id: int,
    current_admin: AdminUser = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    cat = db.query(Category).filter(Category.id == category_id).first()
    if not cat:
        raise HTTPException(status_code=404, detail="Category not found")
    db.delete(cat)
    db.commit()
    return {"message": "Category deleted successfully"}


# ---------------- PROJECTS ----------------

@router.get("/projects", response_model=ProjectPagination)
def list_projects(
    category_slug: Optional[str] = Query(None),
    category_id: Optional[int] = Query(None),
    search: Optional[str] = Query(None),
    status_filter: Optional[str] = Query(None, alias="status"),
    featured: Optional[bool] = Query(None),
    admin_view: bool = Query(False),
    page: int = Query(1, ge=1),
    per_page: int = Query(12, ge=1, le=100),
    db: Session = Depends(get_db)
):
    query = db.query(Project)
    if not admin_view:
        query = query.filter(Project.is_published == True)
    
    if category_slug and category_slug != "all":
        cat = db.query(Category).filter(Category.slug == category_slug).first()
        if cat:
            query = query.filter(Project.category_id == cat.id)
    elif category_id:
        query = query.filter(Project.category_id == category_id)

    if featured is not None:
        query = query.filter(Project.is_featured == featured)

    if status_filter:
        query = query.filter(Project.status == status_filter)

    if search:
        search_pattern = f"%{search}%"
        query = query.filter(
            or_(
                Project.title.ilike(search_pattern),
                Project.summary.ilike(search_pattern),
                Project.description.ilike(search_pattern),
                Project.tech_stack.ilike(search_pattern)
            )
        )

    total = query.count()
    items = query.order_by(desc(Project.is_featured), desc(Project.created_at))\
                 .offset((page - 1) * per_page)\
                 .limit(per_page)\
                 .all()

    return {
        "total": total,
        "page": page,
        "per_page": per_page,
        "items": items
    }

@router.get("/projects/featured", response_model=List[ProjectResponse])
def get_featured_projects(limit: int = 6, db: Session = Depends(get_db)):
    projects = db.query(Project)\
        .filter(Project.is_published == True, Project.is_featured == True)\
        .order_by(desc(Project.created_at))\
        .limit(limit)\
        .all()
    # Fallback if none are explicitly featured
    if not projects:
        projects = db.query(Project)\
            .filter(Project.is_published == True)\
            .order_by(desc(Project.created_at))\
            .limit(limit)\
            .all()
    return projects

@router.get("/projects/{identifier}", response_model=ProjectResponse)
def get_project_details(identifier: str, db: Session = Depends(get_db)):
    # identifier can be id or slug
    if identifier.isdigit():
        project = db.query(Project).filter(Project.id == int(identifier)).first()
    else:
        project = db.query(Project).filter(Project.slug == identifier).first()

    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    # Increment view counter
    project.views_count += 1
    db.commit()
    db.refresh(project)
    return project

@router.post("/projects", response_model=ProjectResponse)
def create_project(
    payload: ProjectCreate,
    current_admin: AdminUser = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    slug = payload.slug or generate_slug(payload.title)
    # Check slug collision
    counter = 1
    original_slug = slug
    while db.query(Project).filter(Project.slug == slug).first():
        slug = f"{original_slug}-{counter}"
        counter += 1

    project = Project(
        title=payload.title,
        slug=slug,
        summary=payload.summary,
        description=payload.description,
        category_id=payload.category_id,
        thumbnail_url=payload.thumbnail_url,
        demo_video_url=payload.demo_video_url,
        live_demo_url=payload.live_demo_url,
        github_url=payload.github_url,
        download_url=payload.download_url,
        tech_stack=payload.tech_stack,
        features=payload.features,
        status=payload.status,
        is_featured=payload.is_featured,
        is_published=payload.is_published
    )
    db.add(project)
    db.flush()

    if payload.images:
        for idx, img in enumerate(payload.images):
            db.add(ProjectImage(
                project_id=project.id,
                image_url=img.image_url,
                caption=img.caption,
                sort_order=img.sort_order if img.sort_order else idx
            ))

    db.commit()
    db.refresh(project)
    return project

@router.put("/projects/{project_id}", response_model=ProjectResponse)
def update_project(
    project_id: int,
    payload: ProjectUpdate,
    current_admin: AdminUser = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    update_data = payload.dict(exclude_unset=True)
    images_data = update_data.pop("images", None)

    for field, val in update_data.items():
        setattr(project, field, val)

    if images_data is not None:
        db.query(ProjectImage).filter(ProjectImage.project_id == project.id).delete()
        for idx, img in enumerate(images_data):
            db.add(ProjectImage(
                project_id=project.id,
                image_url=img["image_url"],
                caption=img.get("caption"),
                sort_order=img.get("sort_order", idx)
            ))

    db.commit()
    db.refresh(project)
    return project

@router.delete("/projects/{project_id}")
def delete_project(
    project_id: int,
    current_admin: AdminUser = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    db.delete(project)
    db.commit()
    return {"message": "Project deleted successfully"}
