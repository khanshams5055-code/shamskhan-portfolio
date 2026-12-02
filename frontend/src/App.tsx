import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AskShamsWidget } from './components/AskShamsWidget';
import { ScrollProgress } from './components/ScrollProgress';
import { CommandPalette } from './components/CommandPalette';
import { ProtectedRoute } from './components/ProtectedRoute';

// Public Pages
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailsPage } from './pages/ProjectDetailsPage';
import { SoftwarePage } from './pages/SoftwarePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AdminLoginPage } from './pages/AdminLoginPage';

// Admin Pages
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminProjects } from './pages/admin/AdminProjects';
import { AdminProjectEditor } from './pages/admin/AdminProjectEditor';
import { AdminSoftware } from './pages/admin/AdminSoftware';
import { AdminSoftwareEditor } from './pages/admin/AdminSoftwareEditor';
import { AdminMessages } from './pages/admin/AdminMessages';
import { AdminSettings } from './pages/admin/AdminSettings';

import { SiteSettings } from './types';
import { settingsApi } from './services/api';

// Public Layout wrapper with Navbar, ScrollProgress, Footer, CommandPalette, and AI Concierge
const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    const loadSettings = async () => {
      try {
        const data = await settingsApi.getSettings();
        setSettings(data);
      } catch (err) {
        console.error('Failed to load global settings', err);
      }
    };
    loadSettings();
  }, [location.pathname]);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFBFC] dark:bg-[#090C12] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <ScrollProgress />
      <Navbar onOpenCommand={() => setPaletteOpen(true)} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
      <AskShamsWidget />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
};

// Keep Admin Console permanently in crisp dark mode
const DarkAdminWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="dark bg-dark-950 text-slate-100 min-h-screen">{children}</div>
);

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Website Routes */}
            <Route
              path="/"
              element={
                <PublicLayout>
                  <HomePage />
                </PublicLayout>
              }
            />
            <Route
              path="/projects"
              element={
                <PublicLayout>
                  <ProjectsPage />
                </PublicLayout>
              }
            />
            <Route
              path="/projects/:slug"
              element={
                <PublicLayout>
                  <ProjectDetailsPage />
                </PublicLayout>
              }
            />
            <Route
              path="/software"
              element={
                <PublicLayout>
                  <SoftwarePage />
                </PublicLayout>
              }
            />
            <Route
              path="/about"
              element={
                <PublicLayout>
                  <AboutPage />
                </PublicLayout>
              }
            />
            <Route
              path="/contact"
              element={
                <PublicLayout>
                  <ContactPage />
                </PublicLayout>
              }
            />

            {/* Admin Login Route */}
            <Route
              path="/admin/login"
              element={
                <DarkAdminWrapper>
                  <AdminLoginPage />
                </DarkAdminWrapper>
              }
            />

            {/* Protected Admin Routes */}
            <Route element={<ProtectedRoute />}>
              <Route
                path="/admin"
                element={
                  <DarkAdminWrapper>
                    <AdminLayout />
                  </DarkAdminWrapper>
                }
              >
                <Route index element={<AdminDashboard />} />
                <Route path="projects" element={<AdminProjects />} />
                <Route path="projects/new" element={<AdminProjectEditor />} />
                <Route path="projects/edit/:id" element={<AdminProjectEditor />} />
                <Route path="software" element={<AdminSoftware />} />
                <Route path="software/new" element={<AdminSoftwareEditor />} />
                <Route path="software/edit/:id" element={<AdminSoftwareEditor />} />
                <Route path="messages" element={<AdminMessages />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>
            </Route>

            {/* Fallback to Home */}
            <Route
              path="*"
              element={
                <PublicLayout>
                  <HomePage />
                </PublicLayout>
              }
            />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
