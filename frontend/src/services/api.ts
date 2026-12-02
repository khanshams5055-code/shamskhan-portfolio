import axios from 'axios';
import {
  Project, Category, Software, SoftwareRelease,
  ContactMessage, SiteSettings, DashboardStats, AdminUser
} from '../types';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

export const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to add Authorization Bearer token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('shams_admin_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor to catch 401s and clean invalid tokens
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        localStorage.removeItem('shams_admin_token');
        localStorage.removeItem('shams_admin_user');
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  }
);

// ----------------- Auth API -----------------
export const authApi = {
  login: async (email: string, password: string): Promise<{ access_token: string; admin: AdminUser }> => {
    const res = await apiClient.post('/auth/login', { email, password });
    return res.data;
  },
  getProfile: async (): Promise<AdminUser> => {
    const res = await apiClient.get('/auth/me');
    return res.data;
  },
  changePassword: async (currentPassword: string, newPassword: string) => {
    const res = await apiClient.post('/auth/change-password', {
      current_password: currentPassword,
      new_password: newPassword,
    });
    return res.data;
  },
};

// ----------------- Projects API -----------------
export const projectsApi = {
  getProjects: async (params?: {
    category_slug?: string;
    category_id?: number;
    search?: string;
    status?: string;
    featured?: boolean;
    admin_view?: boolean;
    page?: number;
    per_page?: number;
  }): Promise<{ total: number; page: number; per_page: number; items: Project[] }> => {
    const res = await apiClient.get('/projects', { params });
    return res.data;
  },
  getFeaturedProjects: async (limit = 6): Promise<Project[]> => {
    const res = await apiClient.get('/projects/featured', { params: { limit } });
    return res.data;
  },
  getProject: async (identifier: string | number): Promise<Project> => {
    const res = await apiClient.get(`/projects/${identifier}`);
    return res.data;
  },
  createProject: async (data: Partial<Project>): Promise<Project> => {
    const res = await apiClient.post('/projects', data);
    return res.data;
  },
  updateProject: async (id: number, data: Partial<Project>): Promise<Project> => {
    const res = await apiClient.put(`/projects/${id}`, data);
    return res.data;
  },
  deleteProject: async (id: number): Promise<{ message: string }> => {
    const res = await apiClient.delete(`/projects/${id}`);
    return res.data;
  },
};

// ----------------- Categories API -----------------
export const categoriesApi = {
  getCategories: async (): Promise<Category[]> => {
    const res = await apiClient.get('/categories');
    return res.data;
  },
  createCategory: async (data: Partial<Category>): Promise<Category> => {
    const res = await apiClient.post('/categories', data);
    return res.data;
  },
  updateCategory: async (id: number, data: Partial<Category>): Promise<Category> => {
    const res = await apiClient.put(`/categories/${id}`, data);
    return res.data;
  },
  deleteCategory: async (id: number): Promise<{ message: string }> => {
    const res = await apiClient.delete(`/categories/${id}`);
    return res.data;
  },
};

// ----------------- Software API -----------------
export const softwareApi = {
  getSoftwareList: async (admin_view = false): Promise<Software[]> => {
    const res = await apiClient.get('/software', { params: { admin_view } });
    return res.data;
  },
  getSoftware: async (identifier: string | number): Promise<Software> => {
    const res = await apiClient.get(`/software/${identifier}`);
    return res.data;
  },
  createSoftware: async (data: Partial<Software> & { initial_version?: string; file_url?: string; file_size_mb?: number }): Promise<Software> => {
    const res = await apiClient.post('/software', data);
    return res.data;
  },
  updateSoftware: async (id: number, data: Partial<Software>): Promise<Software> => {
    const res = await apiClient.put(`/software/${id}`, data);
    return res.data;
  },
  deleteSoftware: async (id: number): Promise<{ message: string }> => {
    const res = await apiClient.delete(`/software/${id}`);
    return res.data;
  },
  addRelease: async (softwareId: number, data: Partial<SoftwareRelease>): Promise<SoftwareRelease> => {
    const res = await apiClient.post(`/software/${softwareId}/releases`, data);
    return res.data;
  },
  downloadSoftware: async (softwareId: number, releaseId?: number): Promise<{ download_url: string; version: string; file_size_mb: number }> => {
    const res = await apiClient.post(`/software/${softwareId}/download`, null, { params: { release_id: releaseId } });
    return res.data;
  },
};

// ----------------- Messages API -----------------
export const messagesApi = {
  sendMessage: async (data: { full_name: string; email: string; subject: string; message: string }): Promise<ContactMessage> => {
    const res = await apiClient.post('/messages', data);
    return res.data;
  },
  getMessages: async (params?: { unread_only?: boolean; search?: string }): Promise<ContactMessage[]> => {
    const res = await apiClient.get('/messages', { params });
    return res.data;
  },
  getMessageDetail: async (id: number): Promise<ContactMessage> => {
    const res = await apiClient.get(`/messages/${id}`);
    return res.data;
  },
  markReadStatus: async (id: number, is_read: boolean): Promise<ContactMessage> => {
    const res = await apiClient.put(`/messages/${id}/read`, null, { params: { is_read } });
    return res.data;
  },
  deleteMessage: async (id: number): Promise<{ message: string }> => {
    const res = await apiClient.delete(`/messages/${id}`);
    return res.data;
  },
};

// ----------------- Settings API -----------------
export const settingsApi = {
  getSettings: async (): Promise<SiteSettings> => {
    const res = await apiClient.get('/settings');
    return res.data;
  },
  updateSettings: async (data: Partial<SiteSettings>): Promise<SiteSettings> => {
    const res = await apiClient.put('/settings', data);
    return res.data;
  },
};

// ----------------- Analytics & Dashboard API -----------------
export const analyticsApi = {
  getDashboardStats: async (): Promise<DashboardStats> => {
    const res = await apiClient.get('/analytics/dashboard');
    return res.data;
  },
  trackView: async (path: string, referrer?: string) => {
    try {
      await apiClient.post('/analytics/view', {
        event_type: 'page_view',
        path,
        referrer: referrer || document.referrer || undefined,
      });
    } catch {
      // silent catch for analytics
    }
  },
};

// ----------------- Uploads API -----------------
export const uploadsApi = {
  uploadImage: async (file: File): Promise<{ url: string; filename: string; size_mb: number }> => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await apiClient.post('/uploads/image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },
  uploadVideo: async (file: File): Promise<{ url: string; filename: string; size_mb: number }> => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await apiClient.post('/uploads/video', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },
  uploadFile: async (file: File): Promise<{ url: string; filename: string; size_mb: number }> => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await apiClient.post('/uploads/file', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },
};
