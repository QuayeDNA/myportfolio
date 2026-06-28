import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { MainLayout } from "./layouts/MainLayout";
import { ProfilePage } from "./pages/ProfilePage";
import { EducationPage } from "./pages/EducationPage";
import { ExperiencePage } from "./pages/ExperiencePage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ContactPage } from "./pages/ContactPage";
import { BlogPage } from "./pages/BlogPage";
import { ResumePage } from "./pages/ResumePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { DesignSystemPage } from "./pages/DesignSystemPage";
import { SanityTestPage } from "./pages/SanityTestPage";
import { ModeProvider } from "./contexts/ModeContext";
import { ThemeProvider } from "./contexts/ThemeContext";

function App() {
  return (
    <ThemeProvider>
    <ModeProvider>
      <Router>
        <MainLayout>
          <Routes>
            <Route path="/" element={<ProfilePage />} />
            <Route path="/education" element={<EducationPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/design-system" element={<DesignSystemPage />} />
            <Route path="/sanity-test" element={<SanityTestPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </MainLayout>
      </Router>
    </ModeProvider>
    </ThemeProvider>
  );
}

export default App;
