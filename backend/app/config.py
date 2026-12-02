import os
from pathlib import Path
from pydantic_settings import BaseSettings

BASE_DIR = Path(__file__).resolve().parent.parent

class Settings(BaseSettings):
    PROJECT_NAME: str = "Shams Khan - Digital Portfolio & Hub"
    VERSION: str = "1.0.0"
    API_PREFIX: str = "/api"
    
    # Database
    DATABASE_URL: str = os.getenv("DATABASE_URL", f"sqlite:///{BASE_DIR}/shams_portfolio.db")
    
    # Security & JWT
    JWT_SECRET_KEY: str = os.getenv("JWT_SECRET_KEY", "shams-khan-ultra-secure-key-2026-ai-revolution-98234")
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days
    
    # Uploads
    UPLOAD_DIR: Path = BASE_DIR / "uploads"
    MAX_IMAGE_SIZE_MB: int = 15
    MAX_FILE_SIZE_MB: int = 150
    MAX_VIDEO_SIZE_MB: int = 80
    
    # Admin Seed Credentials
    ADMIN_DEFAULT_EMAIL: str = os.getenv("ADMIN_DEFAULT_EMAIL", "admin@shamskhan.ai")
    ADMIN_DEFAULT_PASSWORD: str = os.getenv("ADMIN_DEFAULT_PASSWORD", "Admin@Shams2026!")
    ADMIN_DEFAULT_NAME: str = "Shams Khan"
    
    # CORS
    CORS_ORIGINS: list[str] = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://localhost:8000",
        "http://127.0.0.1:8000"
    ]

    class Config:
        env_file = ".env"
        extra = "ignore"

settings = Settings()

# Ensure upload folders exist
(settings.UPLOAD_DIR / "images").mkdir(parents=True, exist_ok=True)
(settings.UPLOAD_DIR / "files").mkdir(parents=True, exist_ok=True)
(settings.UPLOAD_DIR / "videos").mkdir(parents=True, exist_ok=True)
