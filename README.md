# SHAMS KHAN – PERSONAL PORTFOLIO & DIGITAL PROJECT HUB

> **"Building Ideas Into Digital Experiences."**  
> *Exploring AI, developing software, and creating digital solutions that make a difference.*  
> **Profile:** B.Sc. Artificial Intelligence Student (Final Year) | AI & Software Developer | Technology Enthusiast

---

## 🚀 Overview

This repository houses the complete, production-ready, full-stack digital platform for **Shams Khan**. It serves as a personal brand website, an AI research showcase, a downloadable desktop software distribution hub, an interactive visitor contact system, and an administrative CMS dashboard.

---

## 🎨 Visual Identity & Design System

- **Primary Background:** Deep Navy / Almost Black (`#04060a`, `#070a11`, `#0c101c`)
- **Accent Highlight:** Neon / Emerald Green (`#10b981`, `#00ff88`, `#059669`) with subtle atmospheric glow
- **Cards & Elements:** Glassmorphism (`backdrop-blur-md`, subtle 1px border `rgba(255,255,255,0.07)`)
- **Aesthetic Benchmark:** Linear, Vercel, Apple, Modern 2026 SaaS Dark Theme
- **Typography:** Inter (Headings & Body), JetBrains Mono (Tech metrics & Code)

---

## 🛠️ Technology Stack

### Frontend
- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS + PostCSS + Autoprefixer
- **Icons:** Lucide React + Custom SVG Brand Vectors
- **Routing:** React Router v7 (`react-router-dom`)
- **HTTP Client:** Axios (with Bearer token interceptor and auto-logout on 401)

### Backend
- **Framework:** Python 3.14 + FastAPI
- **Validation:** Pydantic v2 + Pydantic-Settings
- **ORM & Migrations:** SQLAlchemy 2.0 (Relational schema, indexes, constraints)
- **Database:** SQLite (default zero-config) / PostgreSQL (switchable via `DATABASE_URL`)
- **Authentication:** JWT Bearer tokens + Cryptographically salted Bcrypt password hashing
- **File Uploads:** Validated multi-part storage (`/uploads/images`, `/uploads/files`, `/uploads/videos`) with size limits and unique UUIDs

---

## 📁 Repository Structure

```
.
├── backend/
│   ├── app/
│   │   ├── routers/
│   │   │   ├── auth.py          # /api/auth (Login, Me, Change Password)
│   │   │   ├── projects.py      # /api/projects & /api/categories (CRUD, filters, views)
│   │   │   ├── software.py      # /api/software (Releases, download tracking)
│   │   │   ├── messages.py      # /api/messages (Rate-limited contact submissions, inbox)
│   │   │   ├── settings.py      # /api/settings (Dynamic public copy & contact channels)
│   │   │   ├── analytics.py     # /api/analytics (Dashboard stats, telemetry tracking)
│   │   │   └── uploads.py       # /api/uploads (Images, screenshots, software binaries)
│   │   ├── auth.py              # Password hashing & JWT token validation
│   │   ├── config.py            # Environment configurations & paths
│   │   ├── database.py          # Engine, sessionmaker, Base
│   │   ├── models.py            # Relational database models
│   │   ├── schemas.py           # Pydantic request/response schemas
│   │   ├── seed.py              # Initial seed data for admin, categories, AI projects
│   │   └── main.py              # FastAPI application entry point & CORS
│   ├── uploads/                 # Static media uploads directory
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/          # Navbar, Footer, Hero, ProjectCard, SoftwareCard, etc.
│   │   ├── context/             # AuthContext (JWT & login state)
│   │   ├── pages/
│   │   │   ├── HomePage.tsx
│   │   │   ├── ProjectsPage.tsx
│   │   │   ├── ProjectDetailsPage.tsx
│   │   │   ├── SoftwarePage.tsx
│   │   │   ├── AboutPage.tsx
│   │   │   ├── ContactPage.tsx
│   │   │   ├── AdminLoginPage.tsx
│   │   │   └── admin/           # Dashboard, Projects, Software, Messages, Settings
│   │   ├── services/api.ts      # Typed API client
│   │   ├── types/index.ts       # TypeScript interfaces
│   │   ├── App.tsx
│   │   ├── index.css            # Custom glassmorphic utilities & glows
│   │   └── main.tsx
│   ├── tailwind.config.js
│   ├── vite.config.ts
│   └── package.json
│
├── run_backend.bat              # Starts backend on http://127.0.0.1:8000
├── run_frontend.bat             # Starts frontend on http://localhost:5173
└── start_all.bat                # 1-click launcher for both servers
```

---

## ⚡ Quick Start Instructions

### 1. Launch Everything in One Click (Windows)
Double-click `start_all.bat` in the root folder. It will:
1. Start the FastAPI backend on `http://127.0.0.1:8000`.
2. Start the Vite React development server on `http://localhost:5173`.
3. Auto-seed initial database tables, admin user, and sample AI projects.

---

### 2. Manual Startup

#### Backend
```bash
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```
- API Documentation (Swagger UI): `http://127.0.0.1:8000/api/docs`
- Health check: `http://127.0.0.1:8000/api/health`

#### Frontend
```bash
cd frontend
npm install
npm run dev
```
- Open `http://localhost:5173` in your browser.

---

## 🔐 Admin Portal & Credentials

- **Admin URL:** `http://localhost:5173/admin/login`
- **Default Email:** `admin@shamskhan.ai`
- **Default Password:** `Admin@Shams2026!`

> **Security Note:** You can change this password at any time from the Admin Dashboard or update the initial credentials in `backend/.env`.

---

## 🌟 Key Features

1. **Dynamic Project Showcase:**
   - Categories: AI, Machine Learning, Web Apps, Desktop Software, Automation, SaaS.
   - Search by keyword or tech stack (e.g., PyTorch, FastAPI).
   - Filter by development status (Completed, Beta, In Development, Research).
   - Dynamic project details pages with screenshot galleries, demo video players, and live links.

2. **Dedicated Software Hub:**
   - Publish desktop utilities and offline AI models.
   - Direct download handling with automatic download counter.
   - Multi-version release history with detailed changelogs and OS compatibility specs.

3. **Interactive Contact System:**
   - Validated message form with built-in anti-spam protection.
   - Real-time persistence to the backend database.
   - Full inbox reader inside the admin panel with reply-by-email shortcuts.

4. **Zero-Code Content Management:**
   - Modify hero text, about journey, skills list, education, social links, email, phone, and footer text directly from `/admin/settings`.
