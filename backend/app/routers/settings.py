import json
from typing import Dict, Any
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import SiteSetting, AdminUser
from app.auth import get_current_admin
from app.schemas import SiteSettingsDict

router = APIRouter(prefix="/settings", tags=["Site Settings"])

DEFAULT_SETTINGS = {
    "website_title": "SHAMS KHAN",
    "hero_heading": "Building Ideas Into Digital Experiences.",
    "hero_subheading": "Exploring AI, developing software, and creating digital solutions that make a difference.",
    "hero_description": "I build AI-powered applications, modern software, and digital solutions. Explore my work, discover my projects, and connect with me.",
    "professional_title": "B.Sc. Artificial Intelligence & ML | AI & Software Developer",
    "about_intro": "B.Sc. in Artificial Intelligence and Machine Learning. Passionate about building robust neural architectures, LLM agents, and high-performance digital tools.",
    "about_journey": "My journey began with exploring deep neural networks, computer vision, and NLP. Over the years, I have architected production-grade web systems, standalone desktop utilities, and autonomous agent pipelines.",
    "about_goals": "To bridge cutting-edge artificial intelligence research with scalable software engineering, crafting tools that empower creators and businesses worldwide.",
    "education": "B.Sc. in Artificial Intelligence & Machine Learning",
    "skills": json.dumps([
        "Python", "PyTorch", "TensorFlow", "FastAPI", "React", "TypeScript",
        "LangChain", "OpenCV", "Docker", "PostgreSQL", "Next.js", "Tailwind CSS"
    ]),
    "contact_email": "Khanshams5055@gmail.com",
    "contact_phone": "+91 9604603977",
    "whatsapp_number": "+91 9604603977",
    "github_url": "https://github.com/khanshams5055-code",
    "linkedin_url": "https://linkedin.com/in/shamskhan-ai",
    "twitter_url": "https://x.com/shamskhan_ai",
    "instagram_url": "",
    "profile_image_url": "",
    "resume_url": "",
    "footer_text": "© 2026 Shams Khan. Built with cutting-edge AI & modern web engineering."
}

@router.get("", response_model=Dict[str, Any])
def get_site_settings(db: Session = Depends(get_db)):
    settings_records = db.query(SiteSetting).all()
    result = dict(DEFAULT_SETTINGS)

    for item in settings_records:
        result[item.key] = item.value

    # Parse JSON fields if necessary
    try:
        if isinstance(result.get("skills"), str):
            result["skills"] = json.loads(result["skills"])
    except Exception:
        result["skills"] = [s.strip() for s in result.get("skills", "").split(",") if s.strip()]

    return result

@router.put("", response_model=Dict[str, Any])
def update_site_settings(
    payload: Dict[str, Any],
    current_admin: AdminUser = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    for key, value in payload.items():
        if isinstance(value, (list, dict)):
            val_str = json.dumps(value)
        else:
            val_str = str(value) if value is not None else ""

        setting = db.query(SiteSetting).filter(SiteSetting.key == key).first()
        if setting:
            setting.value = val_str
        else:
            setting = SiteSetting(key=key, value=val_str)
            db.add(setting)

    db.commit()
    return get_site_settings(db)
