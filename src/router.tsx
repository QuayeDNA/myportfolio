import { Routes, Route } from "react-router-dom";
import { lazy } from "react";

const load = (page: string) =>
  import(`./pages/${page}`).then((module) => ({ default: module[page] }));

const ProfilePage = lazy(() => load("ProfilePage"));
const RoutePlaceholder = lazy(() => load("RoutePlaceholder"));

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
      <Route path="/projects" element={<RoutePlaceholder />} />
      <Route path="/contact" element={<RoutePlaceholder />} />
      <Route path="/blog" element={<RoutePlaceholder />} />
      <Route path="/resume" element={<RoutePlaceholder />} />
      <Route path="*" element={<RoutePlaceholder />} />
    </Routes>
  );
}
