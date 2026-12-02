from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import AdminUser
from app.auth import verify_password, hash_password, create_access_token, get_current_admin
from app.schemas import LoginRequest, TokenResponse, AdminUserResponse, ChangePasswordRequest

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/login", response_model=TokenResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    normalized_email = payload.email.strip().lower()
    admin = db.query(AdminUser).filter(func.lower(AdminUser.email) == normalized_email).first()
    if not admin or not verify_password(payload.password, admin.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token = create_access_token(data={"sub": admin.email, "id": admin.id})
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "admin": admin
    }

@router.get("/me", response_model=AdminUserResponse)
def get_profile(current_admin: AdminUser = Depends(get_current_admin)):
    return current_admin

@router.post("/change-password")
def change_password(
    payload: ChangePasswordRequest,
    current_admin: AdminUser = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    if not verify_password(payload.current_password, current_admin.hashed_password):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Current password is incorrect")
    
    current_admin.hashed_password = hash_password(payload.new_password)
    db.commit()
    return {"message": "Password updated successfully"}

@router.post("/logout")
def logout():
    return {"message": "Logged out successfully"}
