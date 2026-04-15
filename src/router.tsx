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
const RoutePlaceholder = lazy(() =>
  import("./pages/RoutePlaceholder.tsx").then((module) => ({ default: module.RoutePlaceholder }))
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
      <Route path="/education" element={<RoutePlaceholder />} />
      <Route path="/experience" element={<RoutePlaceholder />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/blog" element={<RoutePlaceholder />} />
      <Route path="/resume" element={<RoutePlaceholder />} />
      <Route path="*" element={<RoutePlaceholder />} />
    </Routes>
  );
}
