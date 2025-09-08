import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { LoadingProvider } from './contexts/LoadingContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { CommandPaletteProvider } from './contexts/CommandPaletteContext';
import { LoadingOverlay } from './components/LoadingOverlay';
import { RouteLoadingWrapper } from './components/RouteLoadingWrapper';
import { CommandPalette } from './components/CommandPalette';
import { MainLayout } from './layouts/MainLayout';

// Lazy load components for better code splitting
const ProfilePage = lazy(() => import('./pages/ProfilePage').then(module => ({ default: module.ProfilePage })));
const EducationPage = lazy(() => import('./pages/EducationPage').then(module => ({ default: module.EducationPage })));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage').then(module => ({ default: module.ExperiencePage })));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then(module => ({ default: module.ProjectsPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(module => ({ default: module.ContactPage })));
const LoadingDemo = lazy(() => import('./components/LoadingDemo').then(module => ({ default: module.LoadingDemo })));

// Fallback component for lazy loading
const PageLoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500"></div>
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <LoadingProvider>
        <Router>
          <CommandPaletteProvider>
            <LoadingOverlay />
            <CommandPalette />
            <MainLayout>
              <RouteLoadingWrapper>
                <Suspense fallback={<PageLoadingFallback />}>
                  <Routes>
                    <Route path="/" element={<ProfilePage />} />
                    <Route path="/education" element={<EducationPage />} />
                    <Route path="/experience" element={<ExperiencePage />} />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/loading-demo" element={<LoadingDemo />} />
                  </Routes>
                </Suspense>
              </RouteLoadingWrapper>
            </MainLayout>
          </CommandPaletteProvider>
        </Router>
      </LoadingProvider>
    </ThemeProvider>
  );
}

export default App;
