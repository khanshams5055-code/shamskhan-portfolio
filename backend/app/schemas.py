import datetime
from typing import Optional, List, Any
from pydantic import BaseModel, EmailStr, Field

# ----------------- Auth Schemas -----------------
class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    admin: "AdminUserResponse"

class AdminUserResponse(BaseModel):
    id: int
    email: str
    full_name: str
    avatar_url: Optional[str] = None
    created_at: datetime.datetime

    class Config:
        from_attributes = True

class ChangePasswordRequest(BaseModel):
    current_password: str
    new_password: str = Field(..., min_length=8)

# ----------------- Category Schemas -----------------
class CategoryBase(BaseModel):
    name: str
    slug: str
    description: Optional[str] = None
    sort_order: int = 0

class CategoryCreate(CategoryBase):
    pass

class CategoryUpdate(BaseModel):
    name: Optional[str] = None
    slug: Optional[str] = None
    description: Optional[str] = None
    sort_order: Optional[int] = None

class CategoryResponse(CategoryBase):
    id: int
    project_count: Optional[int] = 0

    class Config:
        from_attributes = True

# ----------------- Project Schemas -----------------
class ProjectImageBase(BaseModel):
    image_url: str
    caption: Optional[str] = None
    sort_order: int = 0

class ProjectImageCreate(ProjectImageBase):
    pass

class ProjectImageResponse(ProjectImageBase):
    id: int
    project_id: int
    created_at: datetime.datetime

    class Config:
        from_attributes = True

class ProjectBase(BaseModel):
    title: str
    slug: str
    summary: str
    description: str
    category_id: int
    thumbnail_url: Optional[str] = None
    demo_video_url: Optional[str] = None
    live_demo_url: Optional[str] = None
    github_url: Optional[str] = None
    download_url: Optional[str] = None
    tech_stack: str = ""  # Comma-separated (e.g. "Python, PyTorch, FastAPI, React")
    features: Optional[str] = ""  # JSON array string or multi-line features
    status: str = "Completed"
    is_featured: bool = False
    is_published: bool = True

class ProjectCreate(ProjectBase):
    images: Optional[List[ProjectImageCreate]] = []

class ProjectUpdate(BaseModel):
    title: Optional[str] = None
    slug: Optional[str] = None
    summary: Optional[str] = None
    description: Optional[str] = None
    category_id: Optional[int] = None
    thumbnail_url: Optional[str] = None
    demo_video_url: Optional[str] = None
    live_demo_url: Optional[str] = None
    github_url: Optional[str] = None
    download_url: Optional[str] = None
    tech_stack: Optional[str] = None
    features: Optional[str] = None
    status: Optional[str] = None
    is_featured: Optional[bool] = None
    is_published: Optional[bool] = None
    images: Optional[List[ProjectImageCreate]] = None

class ProjectResponse(ProjectBase):
    id: int
    views_count: int
    created_at: datetime.datetime
    updated_at: datetime.datetime
    category: Optional[CategoryResponse] = None
    images: List[ProjectImageResponse] = []

    class Config:
        from_attributes = True

class ProjectPagination(BaseModel):
    total: int
    page: int
    per_page: int
    items: List[ProjectResponse]

# ----------------- Software Schemas -----------------
class SoftwareReleaseBase(BaseModel):
    version: str
    release_notes: Optional[str] = None
    changelog: Optional[str] = None
    file_url: str
    file_size_mb: float = 0.0
    is_latest: bool = True

class SoftwareReleaseCreate(SoftwareReleaseBase):
    pass

class SoftwareReleaseResponse(SoftwareReleaseBase):
    id: int
    software_id: int
    download_count: int
    release_date: datetime.datetime
    created_at: datetime.datetime

    class Config:
        from_attributes = True

class SoftwareBase(BaseModel):
    name: str
    slug: str
    short_description: str
    full_description: str
    icon_url: Optional[str] = None
    os_compatibility: str = "Windows 10/11, Linux, macOS"
    category: str = "Developer Tool"
    installation_instructions: Optional[str] = None
    is_published: bool = True

class SoftwareCreate(SoftwareBase):
    initial_version: Optional[str] = None
    file_url: Optional[str] = None
    file_size_mb: Optional[float] = 0.0
    release_notes: Optional[str] = None

class SoftwareUpdate(BaseModel):
    name: Optional[str] = None
    slug: Optional[str] = None
    short_description: Optional[str] = None
    full_description: Optional[str] = None
    icon_url: Optional[str] = None
    os_compatibility: Optional[str] = None
    category: Optional[str] = None
    installation_instructions: Optional[str] = None
    is_published: Optional[bool] = None

class SoftwareResponse(SoftwareBase):
    id: int
    total_downloads: int
    created_at: datetime.datetime
    updated_at: datetime.datetime
    releases: List[SoftwareReleaseResponse] = []
    latest_release: Optional[SoftwareReleaseResponse] = None

    class Config:
        from_attributes = True

# ----------------- Contact Messages -----------------
class ContactMessageCreate(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    subject: str = Field(..., min_length=3, max_length=150)
    message: str = Field(..., min_length=10, max_length=3000)

class ContactMessageResponse(BaseModel):
    id: int
    full_name: str
    email: str
    subject: str
    message: str
    is_read: bool
    created_at: datetime.datetime

    class Config:
        from_attributes = True

# ----------------- Site Settings -----------------
class SiteSettingsDict(BaseModel):
    website_title: str = "SHAMS KHAN"
    hero_heading: str = "Building Ideas Into Digital Experiences."
    hero_subheading: str = "Exploring AI, developing software, and creating digital solutions that make a difference."
    hero_description: str = "I build AI-powered applications, modern software, and digital solutions. Explore my work, discover my projects, and connect with me."
    professional_title: str = "B.Sc. Artificial Intelligence & ML | AI & Software Developer"
    about_intro: str = "B.Sc. in Artificial Intelligence and Machine Learning. Passionate about building robust neural architectures, LLM agents, and high-performance digital tools."
    about_journey: str = "My journey began with exploring deep neural networks, computer vision, and NLP. Over the years, I have architected production-grade web systems, standalone desktop utilities, and autonomous agent pipelines."
    about_goals: str = "To bridge cutting-edge artificial intelligence research with scalable software engineering, crafting tools that empower creators and businesses worldwide."
    education: str = "B.Sc. in Artificial Intelligence & Machine Learning"
    skills: List[str] = [
        "Python", "PyTorch", "TensorFlow", "FastAPI", "React", "TypeScript",
        "LangChain", "OpenCV", "Docker", "PostgreSQL", "Next.js", "Tailwind CSS"
    ]
    contact_email: str = "Khanshams5055@gmail.com"
    contact_phone: str = "+91 9604603977"
    whatsapp_number: str = "+91 9604603977"
    github_url: str = "https://github.com/khanshams5055-code"
    linkedin_url: str = "https://linkedin.com/in/shamskhan-ai"
    twitter_url: str = "https://x.com/shamskhan_ai"
    instagram_url: Optional[str] = ""
    profile_image_url: Optional[str] = None
    resume_url: Optional[str] = None
    footer_text: str = "© 2026 Shams Khan. Built with cutting-edge AI & modern web engineering."

class DashboardStats(BaseModel):
    total_projects: int
    published_projects: int
    draft_projects: int
    featured_projects: int
    total_software: int
    total_downloads: int
    total_messages: int
    unread_messages: int
    total_views: int
    recent_activities: List[Any] = []

class AnalyticsEventCreate(BaseModel):
    event_type: str = "page_view"
    path: str
    referrer: Optional[str] = None
