import type { NavItem } from "../types";

export const navigationItems: NavItem[] = [
  { id: "profile", label: "Profile", icon: "User", path: "/", tooltip: "Profile & About" },
  { id: "education", label: "Education", icon: "GraduationCap", path: "/education", tooltip: "Education & Courses" },
  { id: "experience", label: "Experience", icon: "Briefcase", path: "/experience", tooltip: "Work Experience" },
  { id: "projects", label: "Projects", icon: "Code", path: "/projects", tooltip: "Projects & Portfolio" },
  { id: "resume", label: "Resume", icon: "FileText", path: "/resume", tooltip: "Download Resume" },
  { id: "contact", label: "Contact", icon: "Mail", path: "/contact", tooltip: "Get In Touch" },
  { id: "blog", label: "Blog", icon: "BookOpen", path: "/blog", tooltip: "Articles & Insights" },
];