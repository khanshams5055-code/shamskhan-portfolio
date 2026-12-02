import re
from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import desc
from app.database import get_db
from app.models import Software, SoftwareRelease, AdminUser
from app.auth import get_current_admin
from app.schemas import (
    SoftwareCreate, SoftwareUpdate, SoftwareResponse,
    SoftwareReleaseCreate, SoftwareReleaseResponse
)

router = APIRouter(prefix="/software", tags=["Software Hub"])

def generate_slug(text: str) -> str:
    cleaned = re.sub(r"[^\w\s-]", "", text.lower()).strip()
    return re.sub(r"[-\s]+", "-", cleaned)

@router.get("", response_model=List[SoftwareResponse])
def list_software(
    admin_view: bool = Query(False),
    db: Session = Depends(get_db)
):
    query = db.query(Software)
    if not admin_view:
        query = query.filter(Software.is_published == True)
    
    software_list = query.order_by(desc(Software.created_at)).all()
    results = []
    for s in software_list:
        data = SoftwareResponse.from_orm(s)
        # Attach latest release
        latest = db.query(SoftwareRelease)\
            .filter(SoftwareRelease.software_id == s.id)\
            .order_by(desc(SoftwareRelease.created_at))\
            .first()
        if latest:
            data.latest_release = SoftwareReleaseResponse.from_orm(latest)
        results.append(data)
    return results

@router.get("/{identifier}", response_model=SoftwareResponse)
def get_software(identifier: str, db: Session = Depends(get_db)):
    if identifier.isdigit():
        software = db.query(Software).filter(Software.id == int(identifier)).first()
    else:
        software = db.query(Software).filter(Software.slug == identifier).first()

    if not software:
        raise HTTPException(status_code=404, detail="Software not found")

    data = SoftwareResponse.from_orm(software)
    latest = db.query(SoftwareRelease)\
        .filter(SoftwareRelease.software_id == software.id)\
        .order_by(desc(SoftwareRelease.created_at))\
        .first()
    if latest:
        data.latest_release = SoftwareReleaseResponse.from_orm(latest)
    return data

@router.post("", response_model=SoftwareResponse)
def create_software(
    payload: SoftwareCreate,
    current_admin: AdminUser = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    slug = payload.slug or generate_slug(payload.name)
    counter = 1
    original_slug = slug
    while db.query(Software).filter(Software.slug == slug).first():
        slug = f"{original_slug}-{counter}"
        counter += 1

    software = Software(
        name=payload.name,
        slug=slug,
        short_description=payload.short_description,
        full_description=payload.full_description,
        icon_url=payload.icon_url,
        os_compatibility=payload.os_compatibility,
        category=payload.category,
        installation_instructions=payload.installation_instructions,
        is_published=payload.is_published
    )
    db.add(software)
    db.flush()

    # If initial release details provided
    if payload.initial_version and payload.file_url:
        release = SoftwareRelease(
            software_id=software.id,
            version=payload.initial_version,
            release_notes=payload.release_notes,
            changelog="Initial public release",
            file_url=payload.file_url,
            file_size_mb=payload.file_size_mb or 0.0,
            is_latest=True
        )
        db.add(release)

    db.commit()
    db.refresh(software)
    return software

@router.put("/{software_id}", response_model=SoftwareResponse)
def update_software(
    software_id: int,
    payload: SoftwareUpdate,
    current_admin: AdminUser = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    software = db.query(Software).filter(Software.id == software_id).first()
    if not software:
        raise HTTPException(status_code=404, detail="Software not found")

    for field, val in payload.dict(exclude_unset=True).items():
        setattr(software, field, val)

    db.commit()
    db.refresh(software)
    return software

@router.delete("/{software_id}")
def delete_software(
    software_id: int,
    current_admin: AdminUser = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    software = db.query(Software).filter(Software.id == software_id).first()
    if not software:
        raise HTTPException(status_code=404, detail="Software not found")
    db.delete(software)
    db.commit()
    return {"message": "Software deleted successfully"}

# Releases
@router.post("/{software_id}/releases", response_model=SoftwareReleaseResponse)
def add_software_release(
    software_id: int,
    payload: SoftwareReleaseCreate,
    current_admin: AdminUser = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    software = db.query(Software).filter(Software.id == software_id).first()
    if not software:
        raise HTTPException(status_code=404, detail="Software not found")

    if payload.is_latest:
        # Demote previous releases
        db.query(SoftwareRelease).filter(SoftwareRelease.software_id == software_id).update({"is_latest": False})

    release = SoftwareRelease(
        software_id=software_id,
        version=payload.version,
        release_notes=payload.release_notes,
        changelog=payload.changelog,
        file_url=payload.file_url,
        file_size_mb=payload.file_size_mb,
        is_latest=payload.is_latest
    )
    db.add(release)
    db.commit()
    db.refresh(release)
    return release

@router.post("/{software_id}/download")
def record_download(
    software_id: int,
    release_id: Optional[int] = Query(None),
    db: Session = Depends(get_db)
):
    software = db.query(Software).filter(Software.id == software_id).first()
    if not software:
        raise HTTPException(status_code=404, detail="Software not found")

    software.total_downloads += 1

    release = None
    if release_id:
        release = db.query(SoftwareRelease).filter(
            SoftwareRelease.id == release_id,
            SoftwareRelease.software_id == software_id
        ).first()
    else:
        release = db.query(SoftwareRelease).filter(
            SoftwareRelease.software_id == software_id
        ).order_by(desc(SoftwareRelease.is_latest), desc(SoftwareRelease.created_at)).first()

    if release:
        release.download_count += 1
        db.commit()
        return {
            "status": "success",
            "download_url": release.file_url,
            "version": release.version,
            "file_size_mb": release.file_size_mb,
            "total_downloads": software.total_downloads
        }

    db.commit()
    return {
        "status": "success",
        "download_url": None,
        "message": "No download binary available currently"
    }
