import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LoadingProvider } from './contexts/LoadingContext';
import { LoadingOverlay } from './components/LoadingOverlay';
import { RouteLoadingWrapper } from './components/RouteLoadingWrapper';
import { LoadingDemo } from './components/LoadingDemo';
import { MainLayout } from './layouts/MainLayout';
import { ProfilePage } from './pages/ProfilePage';
import { EducationPage } from './pages/EducationPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ContactPage } from './pages/ContactPage';

function App() {
  return (
    <LoadingProvider>
      <Router>
        <LoadingOverlay />
        <MainLayout>
          <RouteLoadingWrapper>
            <Routes>
              <Route path="/" element={<ProfilePage />} />
              <Route path="/education" element={<EducationPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/loading-demo" element={<LoadingDemo />} />
            </Routes>
          </RouteLoadingWrapper>
        </MainLayout>
      </Router>
    </LoadingProvider>
  );
}

export default App;
