import json
import datetime
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models import AdminUser, Category, Project, ProjectImage, Software, SoftwareRelease, SiteSetting
from app.auth import hash_password
from app.config import settings

def seed_initial_data():
    db: Session = SessionLocal()
    try:
        # 1. Seed Admin User
        admin = db.query(AdminUser).first()
        if not admin:
            hashed = hash_password(settings.ADMIN_DEFAULT_PASSWORD)
            new_admin = AdminUser(
                email=settings.ADMIN_DEFAULT_EMAIL,
                hashed_password=hashed,
                full_name=settings.ADMIN_DEFAULT_NAME,
                avatar_url=""
            )
            db.add(new_admin)
            db.commit()
            print(f"[Seed] Admin user created: {settings.ADMIN_DEFAULT_EMAIL}")

        # 2. Seed Categories
        categories_data = [
            ("Artificial Intelligence", "artificial-intelligence", "Deep learning models, neural networks, and generative AI systems.", 1),
            ("Machine Learning", "machine-learning", "Supervised, unsupervised, predictive algorithms and data science pipelines.", 2),
            ("Web Applications", "web-applications", "Full-stack web applications, reactive dashboards, and client portals.", 3),
            ("Desktop Software", "desktop-software", "Cross-platform desktop tools, inference engines, and utilities.", 4),
            ("Mobile Applications", "mobile-applications", "Cross-platform mobile apps for iOS and Android.", 5),
            ("Automation Tools", "automation-tools", "Intelligent bots, scrapers, and workflow automation systems.", 6),
            ("SaaS Products", "saas-products", "Cloud-hosted multi-tenant software as a service products.", 7),
            ("Other Projects", "other-projects", "Experimental research, robotics, and creative digital experiments.", 8),
        ]

        cat_map = {}
        for name, slug, desc_text, order in categories_data:
            cat = db.query(Category).filter(Category.slug == slug).first()
            if not cat:
                cat = Category(name=name, slug=slug, description=desc_text, sort_order=order)
                db.add(cat)
                db.flush()
            cat_map[slug] = cat.id
        db.commit()

        # 3. Seed Site Settings
        default_settings = {
            "website_title": "SHAMS KHAN",
            "hero_heading": "Building Ideas Into Digital Experiences.",
            "hero_subheading": "Exploring AI, developing software, and creating digital solutions that make a difference.",
            "hero_description": "I build AI-powered applications, modern software, and digital solutions — specializing in Artificial Intelligence, neural networks, and scalable full-stack architecture.",
            "professional_title": "B.Sc. Artificial Intelligence & ML | AI & Software Developer",
            "about_intro": "Hello, I am Shams Khan — B.Sc. in Artificial Intelligence and Machine Learning. My passion lies at the intersection of deep learning research and practical software engineering.",
            "about_journey": "From writing my first Python algorithms to architecting multi-agent LLM systems and custom computer vision pipelines, I have always been obsessed with turning complex theoretical ideas into responsive, production-ready digital products. I combine clean UI design with robust backend engineering.",
            "about_goals": "My goal is to design scalable AI applications that solve real-world problems—empowering people, streamlining workflows, and advancing the frontiers of autonomous intelligence.",
            "education": "B.Sc. in Artificial Intelligence & Machine Learning",
            "skills": json.dumps([
                "Python", "PyTorch", "TensorFlow", "FastAPI", "React", "TypeScript",
                "LangChain", "OpenCV", "Scikit-Learn", "Docker", "PostgreSQL", "Tailwind CSS",
                "Git & GitHub", "REST APIs", "Vector DBs (Chroma/FAISS)", "Linux"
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
            "footer_text": "© 2026 Shams Khan. Built with modern AI engineering & full-stack craft."
        }

        for k, v in default_settings.items():
            existing_setting = db.query(SiteSetting).filter(SiteSetting.key == k).first()
            if not existing_setting:
                db.add(SiteSetting(key=k, value=str(v)))
            elif k == "github_url" and existing_setting.value == "https://github.com/shamskhan-ai":
                existing_setting.value = "https://github.com/khanshams5055-code"
        db.commit()

        # 4. Seed Impressive Projects (if empty)
        if db.query(Project).count() == 0:
            sample_projects = [
                {
                    "title": "NeuroVision AI: Multi-Modal Medical Diagnostic Assistant",
                    "slug": "neurovision-ai-diagnostic-assistant",
                    "summary": "Deep learning convolutional system capable of analyzing chest X-rays, MRI scans, and dermatological images with 94.8% diagnostic accuracy.",
                    "description": "NeuroVision AI is a medical-grade computer vision diagnostic assistant developed during my final year research. The platform utilizes transfer learning on EfficientNet-V2 and Vision Transformers (ViT) with Grad-CAM heatmaps to provide explainable AI insights for healthcare practitioners.\n\nKey capabilities include automated lesion segmentation, anomaly severity scoring, DICOM format compatibility, and end-to-end encrypted patient data handling.",
                    "category_id": cat_map.get("artificial-intelligence", 1),
                    "thumbnail_url": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
                    "live_demo_url": "https://neurovision-demo.shamskhan.ai",
                    "github_url": "https://github.com/shamskhan-ai/neurovision-ai",
                    "download_url": "",
                    "tech_stack": "Python, PyTorch, TorchVision, FastAPI, React, TypeScript, Grad-CAM, Docker",
                    "features": json.dumps([
                        "Multi-modal image analysis for X-Ray, CT, and MRI",
                        "Grad-CAM visual explainability and attention heatmaps",
                        "94.8% benchmark validation accuracy across 50,000+ clinical images",
                        "Sub-200ms real-time inference latency with TensorRT optimization",
                        "HIPAA-compliant metadata scrubbing and anonymization"
                    ]),
                    "status": "Completed",
                    "is_featured": True,
                    "is_published": True,
                    "views_count": 342
                },
                {
                    "title": "AgentFlow: Autonomous Multi-Agent LLM Orchestration Platform",
                    "slug": "agentflow-multi-agent-orchestration",
                    "summary": "Distributed agent orchestration engine enabling autonomous LLM teams to collaborate, write code, browse the web, and execute complex workflows.",
                    "description": "AgentFlow is an enterprise-ready framework for managing coordinated networks of intelligent software agents. Instead of single prompt-response interactions, AgentFlow coordinates specialized worker agents—such as Researcher, Architect, Coder, and Verifier—to break down open-ended objectives, formulate dynamic execution graphs, and self-correct on failure.\n\nIncludes built-in short-term and long-term memory via ChromaDB vector stores, sandboxed shell execution, and WebSocket-driven live visual state tracing.",
                    "category_id": cat_map.get("artificial-intelligence", 1),
                    "thumbnail_url": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
                    "live_demo_url": "https://agentflow.shamskhan.ai",
                    "github_url": "https://github.com/shamskhan-ai/agentflow-core",
                    "download_url": "",
                    "tech_stack": "Python, LangChain, OpenAI API, FastAPI, Redis, React, Tailwind CSS, ChromaDB",
                    "features": json.dumps([
                        "Dynamic DAG task execution and automated subagent delegation",
                        "Vector memory retrieval with cosine similarity semantic clustering",
                        "Sandboxed code execution environment with timeout safeguards",
                        "Real-time WebSocket streaming of agent thought logs and actions",
                        "Custom tool definition interface for plug-and-play API extensions"
                    ]),
                    "status": "Completed",
                    "is_featured": True,
                    "is_published": True,
                    "views_count": 512
                },
                {
                    "title": "EdgeML Vision Studio: Embedded Real-time Inference Engine",
                    "slug": "edgeml-vision-studio",
                    "summary": "Lightweight cross-platform desktop application for real-time edge computer vision, object tracking, and custom YOLOv8 model benchmarking.",
                    "description": "EdgeML Vision Studio allows machine learning engineers and developers to connect USB cameras, RTSP IP video feeds, or video files to benchmark edge-optimized vision models with zero code. Supports ONNX Runtime, OpenVINO, and TensorRT backends for ultra-low latency.",
                    "category_id": cat_map.get("desktop-software", 4),
                    "thumbnail_url": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
                    "live_demo_url": "",
                    "github_url": "https://github.com/shamskhan-ai/edgeml-vision-studio",
                    "download_url": "/api/software/1/download",
                    "tech_stack": "Python, PyQt6, OpenCV, ONNX Runtime, YOLOv8, C++ bindings",
                    "features": json.dumps([
                        "Real-time multi-threaded video stream processing at 60+ FPS",
                        "Drag-and-drop ONNX and PyTorch custom weights loader",
                        "Bounding box, semantic segmentation, and keypoint pose overlays",
                        "Performance telemetry: FPS, GPU VRAM usage, inference latency graph",
                        "One-click batch export of detection clips and CSV metrics"
                    ]),
                    "status": "Completed",
                    "is_featured": True,
                    "is_published": True,
                    "views_count": 289
                },
                {
                    "title": "DeepCode Reviewer: Automated Security & Code Quality Scanner",
                    "slug": "deepcode-reviewer-ai",
                    "summary": "AI-powered static code analysis platform that detects security vulnerabilities, memory leaks, and performance bottlenecks in Git repositories.",
                    "description": "DeepCode Reviewer connects with GitHub webhooks to automatically review Pull Requests. Powered by fine-tuned CodeLlama and custom abstract syntax tree (AST) parsers, it highlights antipatterns and suggests precise diff fixes directly in PR comments.",
                    "category_id": cat_map.get("machine-learning", 2),
                    "thumbnail_url": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
                    "live_demo_url": "https://deepcode.shamskhan.ai",
                    "github_url": "https://github.com/shamskhan-ai/deepcode-reviewer",
                    "download_url": "",
                    "tech_stack": "Python, FastAPI, Tree-sitter, PyTorch, React, PostgreSQL, Docker",
                    "features": json.dumps([
                        "AST parsing combined with neural code comprehension",
                        "Zero-false-positive heuristic verification pipeline",
                        "Instant GitHub PR inline comment integration",
                        "OWASP Top 10 security vulnerability detection"
                    ]),
                    "status": "Beta",
                    "is_featured": False,
                    "is_published": True,
                    "views_count": 184
                },
                {
                    "title": "OmniScrape AI: Intelligent Unstructured Web Extractor",
                    "slug": "omni-scrape-ai-extractor",
                    "summary": "Autonomous web harvesting engine that converts arbitrary website structures into structured JSON schemas using LLM-driven visual DOM mapping.",
                    "description": "Traditional web scrapers break when CSS selectors change. OmniScrape AI uses semantic layout analysis to recognize tabular data, pricing, articles, and product catalogs regardless of DOM mutations.",
                    "category_id": cat_map.get("automation-tools", 6),
                    "thumbnail_url": "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=800&q=80",
                    "live_demo_url": "",
                    "github_url": "https://github.com/shamskhan-ai/omniscrape-ai",
                    "download_url": "",
                    "tech_stack": "Python, Playwright, BeautifulSoup, FastAPI, Celery, Redis",
                    "features": json.dumps([
                        "Zero-selector extraction based on natural language queries",
                        "Headless browser pool with anti-bot evasion heuristics",
                        "Continuous schema drift reconciliation",
                        "Exports directly to S3, PostgreSQL, or REST webhooks"
                    ]),
                    "status": "Completed",
                    "is_featured": False,
                    "is_published": True,
                    "views_count": 215
                },
                {
                    "title": "PulseSaaS: Real-time Developer Analytics & Metrics Dashboard",
                    "slug": "pulse-saas-developer-analytics",
                    "summary": "Modern cloud analytics dashboard delivering real-time telemetry, API usage trends, and server health tracking with sleek glassmorphism UI.",
                    "description": "A high-performance observability platform built with Next.js, FastAPI, and TimescaleDB to aggregate millions of microservice logs and render 60 FPS interactive SVG dashboards.",
                    "category_id": cat_map.get("saas-products", 7),
                    "thumbnail_url": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
                    "live_demo_url": "https://pulsesaas-demo.shamskhan.ai",
                    "github_url": "https://github.com/shamskhan-ai/pulsesaas",
                    "download_url": "",
                    "tech_stack": "React, TypeScript, Tailwind CSS, FastAPI, TimescaleDB, Recharts",
                    "features": json.dumps([
                        "Sub-50ms query times over 10M+ time-series records",
                        "Custom alert webhooks for Discord, Slack, and Email",
                        "Responsive dark glassmorphism interface inspired by Linear and Vercel"
                    ]),
                    "status": "In Development",
                    "is_featured": False,
                    "is_published": True,
                    "views_count": 145
                }
            ]

            for p_data in sample_projects:
                proj = Project(**p_data)
                db.add(proj)
                db.flush()
                # Add sample screenshot images for project details page
                db.add(ProjectImage(
                    project_id=proj.id,
                    image_url=proj.thumbnail_url,
                    caption="Main Dashboard Overview",
                    sort_order=1
                ))
            db.commit()
            print("[Seed] Sample projects successfully created.")

        # 4b. Seed Shams Khan's flagship project GenzyBot once (idempotent)
        genzybot_seeded = db.query(SiteSetting).filter(SiteSetting.key == "seeded_genzybot_v1").first()
        if not genzybot_seeded:
            if not db.query(Project).filter(Project.slug == "genzybot-ai-platform").first():
                genzybot_project = Project(
                    title="GenzyBot: Autonomous AI Agent Studio & Neural Voice Telephony",
                    slug="genzybot-ai-platform",
                    summary="Enterprise visual AI agent builder and multi-courier logistics platform featuring PostgreSQL pgvector RAG, WhatsApp Cloud API automation, and 480ms neural voice telephony.",
                    description=(
                        "GenzyBot Studio is an enterprise autonomous AI agent & chatbot development platform built to help businesses design agent logic, ground responses in business knowledge, and deploy across Web, WhatsApp, and AI Phone Calling.\n\n"
                        "Core Architecture & Engineering:\n"
                        "• Visual Agent Studio & ReAct Loop: Supports drag-and-drop conversational flows, conditional branching, and code-level customization with autonomous tool execution.\n"
                        "• Zero-Hallucination pgvector RAG: Ingests PDFs, websites (BeautifulSoup4 crawler), spreadsheets, and structured business data using 500-token recursive chunking (50-token overlap) and 1,536-dimensional OpenAI Embeddings in PostgreSQL pgvector with source citations.\n"
                        "• 480ms Neural Voice Telephony: Real-time Hinglish, Hindi, English, and 30+ language voice agents (Bolna Outbound & Vapi WebRTC) handling abandoned cart recovery, 30-second lead follow-ups, COD order confirmation, and mood detection.\n"
                        "• Omnichannel & Logistics Suite: Official Meta WhatsApp Cloud API webhook automation, 1-line Shopify/WordPress/React embed widget, automated CRM lead capture, Delhivery & Shipmozo AWB courier tracking, Google OAuth 2.0, and Razorpay INR billing."
                    ),
                    category_id=cat_map.get("artificial-intelligence", 1),
                    thumbnail_url="/projects/genzybot.png",
                    live_demo_url="https://www.genzybot.in",
                    github_url="https://github.com/khanshams5055-code/GenzyBotBuilder",
                    download_url="",
                    tech_stack="Python, FastAPI, React, PostgreSQL, pgvector, LLaMA-3.3-70B, Groq, OpenAI Embeddings, WhatsApp Cloud API, Bolna, Vapi, Razorpay",
                    features=json.dumps([
                        "Visual Agent Studio with autonomous ReAct reasoning loop and flow branching",
                        "Zero-hallucination PostgreSQL pgvector RAG with 500-token chunking and citations",
                        "480ms Neural Voice Telephony in Hinglish, Hindi & 30+ languages (Bolna & Vapi)",
                        "Automated cart recovery calls, 30s lead follow-ups, and COD order verification",
                        "Official Meta WhatsApp Cloud API webhooks, CRM lead capture & 1-line web widget",
                        "Smart multi-courier AWB tracking (Delhivery & Shipmozo) with 99.98% uptime SLA"
                    ]),
                    status="Completed",
                    is_featured=True,
                    is_published=True,
                    views_count=480,
                )
                db.add(genzybot_project)
                db.flush()
                db.add(ProjectImage(
                    project_id=genzybot_project.id,
                    image_url="/projects/genzybot.png",
                    caption="GenzyBot Autonomous Studio Landing Page (www.genzybot.in)",
                    sort_order=1,
                ))
            db.add(SiteSetting(key="seeded_genzybot_v1", value="true"))
            db.commit()
            print("[Seed] GenzyBot flagship project added cleanly.")

        # 5. Seed Software Hub Entry
        if db.query(Software).count() == 0:
            soft = Software(
                name="EdgeML Vision Studio",
                slug="edgeml-vision-studio",
                short_description="High-performance desktop computer vision inference suite for running YOLOv8, MobileNet, and custom PyTorch models locally.",
                full_description="EdgeML Vision Studio is an ultra-fast desktop application designed for AI researchers, robotics engineers, and developers. Run real-time object detection, pose estimation, and segmentation models directly on your local GPU or CPU with negligible latency.",
                icon_url="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=300&q=80",
                os_compatibility="Windows 10/11 (x64), Ubuntu 20.04+, macOS Apple Silicon",
                category="AI / Computer Vision Tool",
                installation_instructions="### Windows Installation Guide:\n1. Download the setup executable (`EdgeML_Vision_Studio_v1.2.0_x64.zip`).\n2. Extract the archive to your preferred directory.\n3. Run `EdgeML_Vision_Studio.exe` as Administrator.\n4. (Optional) For NVIDIA CUDA acceleration, ensure CUDA 12.0+ is installed on your system.\n\n### Linux (Ubuntu/Debian):\n```bash\nsudo apt install libgl1-mesa-glx\nunzip EdgeML_Vision_Studio_v1.2.0_linux.zip\n./EdgeML_Vision_Studio\n```",
                is_published=True,
                total_downloads=142
            )
            db.add(soft)
            db.flush()

            rel = SoftwareRelease(
                software_id=soft.id,
                version="v1.2.0",
                release_notes="Added support for TensorRT 10.0 acceleration, custom camera calibration matrices, and dark mode interface overhaul.",
                changelog="- Feature: Added multi-camera simultaneous RTSP ingestion.\n- Optimization: Reduced VRAM usage by 38% for YOLOv8x.\n- Fix: Resolved memory leak during 24-hour continuous streaming sessions.",
                file_url="https://github.com/shamskhan-ai/edgeml-vision-studio/releases/download/v1.2.0/EdgeML_Vision_Studio_v1.2.0_x64.zip",
                file_size_mb=48.5,
                is_latest=True,
                download_count=142
            )
            db.add(rel)
            db.commit()
            print("[Seed] Sample software hub entry created.")

    except Exception as e:
        db.rollback()
        print(f"[Seed] Error seeding data: {e}")
    finally:
        db.close()
