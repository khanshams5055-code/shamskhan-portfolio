import os
import uuid
from pathlib import Path
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from app.config import settings
from app.models import AdminUser
from app.auth import get_current_admin

router = APIRouter(prefix="/uploads", tags=["File Uploads"])

ALLOWED_IMAGE_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif"}
ALLOWED_VIDEO_EXTS = {".mp4", ".webm", ".mov", ".mkv"}
ALLOWED_FILE_EXTS = {".zip", ".tar.gz", ".exe", ".dmg", ".pkg", ".appimage", ".deb", ".rpm", ".pdf", ".whl", ".bin"}

def sanitize_and_save(file: UploadFile, subfolder: str, allowed_exts: set, max_size_mb: int) -> dict:
    ext = Path(file.filename or "").suffix.lower()
    if ext not in allowed_exts:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file format '{ext}'. Allowed formats: {', '.join(sorted(allowed_exts))}"
        )

    # Read content to check file size
    content = file.file.read()
    size_mb = len(content) / (1024 * 1024)
    if size_mb > max_size_mb:
        raise HTTPException(
            status_code=400,
            detail=f"File exceeds maximum allowed size of {max_size_mb}MB (File size: {size_mb:.2f}MB)"
        )

    unique_filename = f"{uuid.uuid4().hex}{ext}"
    target_dir = settings.UPLOAD_DIR / subfolder
    target_dir.mkdir(parents=True, exist_ok=True)
    destination = target_dir / unique_filename

    with open(destination, "wb") as f:
        f.write(content)

    relative_url = f"/uploads/{subfolder}/{unique_filename}"
    return {
        "url": relative_url,
        "filename": file.filename,
        "saved_as": unique_filename,
        "size_mb": round(size_mb, 2)
    }

@router.post("/image")
def upload_image(
    file: UploadFile = File(...),
    current_admin: AdminUser = Depends(get_current_admin)
):
    return sanitize_and_save(file, "images", ALLOWED_IMAGE_EXTS, settings.MAX_IMAGE_SIZE_MB)

@router.post("/video")
def upload_video(
    file: UploadFile = File(...),
    current_admin: AdminUser = Depends(get_current_admin)
):
    return sanitize_and_save(file, "videos", ALLOWED_VIDEO_EXTS, settings.MAX_VIDEO_SIZE_MB)

@router.post("/file")
def upload_binary_file(
    file: UploadFile = File(...),
    current_admin: AdminUser = Depends(get_current_admin)
):
    return sanitize_and_save(file, "files", ALLOWED_FILE_EXTS, settings.MAX_FILE_SIZE_MB)
