import datetime
from sqlalchemy import (
    Column, Integer, String, Text, Boolean, DateTime, ForeignKey, Float
)
from sqlalchemy.orm import relationship
from app.database import Base

class AdminUser(Base):
    __tablename__ = "admin_users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255), default="Shams Khan")
    avatar_url = Column(String(500), nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)


class Category(Base):
    __tablename__ = "project_categories"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), unique=True, index=True, nullable=False)
    slug = Column(String(100), unique=True, index=True, nullable=False)
    description = Column(String(255), nullable=True)
    sort_order = Column(Integer, default=0)

    projects = relationship("Project", back_populates="category", cascade="all, delete-orphan")


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False, index=True)
    slug = Column(String(255), unique=True, index=True, nullable=False)
    summary = Column(String(500), nullable=False)
    description = Column(Text, nullable=False)
    category_id = Column(Integer, ForeignKey("project_categories.id"), nullable=False)
    thumbnail_url = Column(String(500), nullable=True)
    demo_video_url = Column(String(500), nullable=True)
    live_demo_url = Column(String(500), nullable=True)
    github_url = Column(String(500), nullable=True)
    download_url = Column(String(500), nullable=True)
    tech_stack = Column(Text, nullable=False, default="")  # Comma-separated or JSON list
    features = Column(Text, nullable=True, default="")      # JSON string or bullet points
    status = Column(String(50), default="Completed")       # Completed, In Development, Beta, Research
    is_featured = Column(Boolean, default=False, index=True)
    is_published = Column(Boolean, default=True, index=True)
    views_count = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.datetime.utcnow, index=True)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

    category = relationship("Category", back_populates="projects")
    images = relationship("ProjectImage", back_populates="project", cascade="all, delete-orphan", order_by="ProjectImage.sort_order")


class ProjectImage(Base):
    __tablename__ = "project_images"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("projects.id", ondelete="CASCADE"), nullable=False)
    image_url = Column(String(500), nullable=False)
    caption = Column(String(255), nullable=True)
    sort_order = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    project = relationship("Project", back_populates="images")


class Software(Base):
    __tablename__ = "software"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False, index=True)
    slug = Column(String(255), unique=True, index=True, nullable=False)
    short_description = Column(String(500), nullable=False)
    full_description = Column(Text, nullable=False)
    icon_url = Column(String(500), nullable=True)
    os_compatibility = Column(String(255), default="Windows 10/11, Linux, macOS")
    category = Column(String(100), default="Developer Tool")
    installation_instructions = Column(Text, nullable=True)
    is_published = Column(Boolean, default=True, index=True)
    total_downloads = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

    releases = relationship("SoftwareRelease", back_populates="software", cascade="all, delete-orphan", order_by="desc(SoftwareRelease.created_at)")


class SoftwareRelease(Base):
    __tablename__ = "software_releases"

    id = Column(Integer, primary_key=True, index=True)
    software_id = Column(Integer, ForeignKey("software.id", ondelete="CASCADE"), nullable=False)
    version = Column(String(50), nullable=False)
    release_notes = Column(Text, nullable=True)
    changelog = Column(Text, nullable=True)
    file_url = Column(String(500), nullable=False)
    file_size_mb = Column(Float, default=0.0)
    release_date = Column(DateTime, default=datetime.datetime.utcnow)
    is_latest = Column(Boolean, default=True)
    download_count = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    software = relationship("Software", back_populates="releases")


class ContactMessage(Base):
    __tablename__ = "contact_messages"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(255), nullable=False)
    email = Column(String(255), nullable=False, index=True)
    subject = Column(String(255), nullable=False)
    message = Column(Text, nullable=False)
    is_read = Column(Boolean, default=False, index=True)
    ip_address = Column(String(100), nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow, index=True)


class SiteSetting(Base):
    __tablename__ = "site_settings"

    id = Column(Integer, primary_key=True, index=True)
    key = Column(String(100), unique=True, index=True, nullable=False)
    value = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)


class AnalyticsEvent(Base):
    __tablename__ = "analytics_events"

    id = Column(Integer, primary_key=True, index=True)
    event_type = Column(String(50), default="page_view", index=True)
    path = Column(String(255), nullable=False)
    referrer = Column(String(255), nullable=True)
    user_agent = Column(String(255), nullable=True)
    ip_address = Column(String(100), nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow, index=True)
