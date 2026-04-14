import { Routes, Route } from "react-router-dom";
import { lazy } from "react";

const load = (page: string) =>
  import(`./pages/${page}`).then((module) => ({ default: module[page] }));

const ProfilePage = lazy(() => load("ProfilePage"));
const RoutePlaceholder = lazy(() => load("RoutePlaceholder"));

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
