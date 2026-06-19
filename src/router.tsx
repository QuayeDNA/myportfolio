import { Routes, Route } from "react-router-dom";
import { lazy } from "react";

const ProfilePage = lazy(() =>
  import("./pages/ProfilePage.tsx").then((module) => ({ default: module.ProfilePage }))
);
const ContactPage = lazy(() =>
  import("./pages/ContactPage.tsx").then((module) => ({ default: module.ContactPage }))
);
const ProjectsPage = lazy(() =>
  import("./pages/ProjectsPage.tsx").then((module) => ({ default: module.ProjectsPage }))
);
const ExperiencePage = lazy(() =>
  import("./pages/ExperiencePage.tsx").then((module) => ({ default: module.ExperiencePage }))
);
const EducationPage = lazy(() =>
  import("./pages/EducationPage.tsx").then((module) => ({ default: module.EducationPage }))
);
const BlogPage = lazy(() =>
  import("./pages/BlogPage.tsx").then((module) => ({ default: module.BlogPage }))
);
const ResumePage = lazy(() =>
  import("./pages/ResumePage.tsx").then((module) => ({ default: module.ResumePage }))
);
const NotFoundPage = lazy(() =>
  import("./pages/NotFoundPage.tsx").then((module) => ({ default: module.NotFoundPage }))
);

export function RouterLoadingFallback() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-paper">
      <div
        className="w-6 h-6 border-2 border-ink border-t-accent animate-spin"
        style={{ borderRadius: 0 }}
      />
    </div>
  );
}

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<ProfilePage />} />
      <Route path="/education" element={<EducationPage />} />
      <Route path="/experience" element={<ExperiencePage />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/resume" element={<ResumePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
