export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  sort_order: number;
  project_count?: number;
}

export interface ProjectImage {
  id?: number;
  project_id?: number;
  image_url: string;
  caption?: string;
  sort_order?: number;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  summary: string;
  description: string;
  category_id: number;
  thumbnail_url?: string;
  demo_video_url?: string;
  live_demo_url?: string;
  github_url?: string;
  download_url?: string;
  tech_stack: string;
  features?: string;
  status: 'Completed' | 'In Development' | 'Beta' | 'Research' | string;
  is_featured: boolean;
  is_published: boolean;
  views_count: number;
  created_at: string;
  updated_at: string;
  category?: Category;
  images?: ProjectImage[];
}

export interface SoftwareRelease {
  id: number;
  software_id: number;
  version: string;
  release_notes?: string;
  changelog?: string;
  file_url: string;
  file_size_mb: number;
  release_date: string;
  is_latest: boolean;
  download_count: number;
  created_at: string;
}

export interface Software {
  id: number;
  name: string;
  slug: string;
  short_description: string;
  full_description: string;
  icon_url?: string;
  os_compatibility: string;
  category: string;
  installation_instructions?: string;
  is_published: boolean;
  total_downloads: number;
  created_at: string;
  updated_at: string;
  latest_release?: SoftwareRelease;
  releases?: SoftwareRelease[];
}

export interface ContactMessage {
  id: number;
  full_name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface SiteSettings {
  website_title: string;
  hero_heading: string;
  hero_subheading: string;
  hero_description: string;
  professional_title: string;
  about_intro: string;
  about_journey: string;
  about_goals: string;
  education: string;
  skills: string[];
  contact_email: string;
  contact_phone: string;
  whatsapp_number: string;
  github_url: string;
  linkedin_url: string;
  twitter_url: string;
  instagram_url?: string;
  profile_image_url?: string;
  resume_url?: string;
  footer_text: string;
}

export interface DashboardStats {
  total_projects: number;
  published_projects: number;
  draft_projects: number;
  featured_projects: number;
  total_software: number;
  total_downloads: number;
  total_messages: number;
  unread_messages: number;
  total_views: number;
  recent_activities: Array<{
    type: string;
    title: string;
    subtitle: string;
    timestamp: string;
    unread?: boolean;
    status?: string;
  }>;
}

export interface AdminUser {
  id: number;
  email: string;
  full_name: string;
  avatar_url?: string;
  created_at: string;
}
