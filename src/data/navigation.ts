import type { NavItem } from "../types";

export const navigationItems: NavItem[] = [
  { id: "home", label: "Home", icon: "User", path: "/", tooltip: "Home" },
  { id: "work", label: "Work", icon: "Code", path: "/work", tooltip: "Work — 3 practice areas" },
  { id: "about", label: "About", icon: "GraduationCap", path: "/about", tooltip: "About" },
  { id: "contact", label: "Contact", icon: "Mail", path: "/contact", tooltip: "Get In Touch" },
];

export const workSubNav: NavItem[] = [
  { id: "software-dev", label: "Software Dev", icon: "Code", path: "/work/software-dev", tooltip: "Web, mobile, tools" },
  { id: "game-dev", label: "Game Dev", icon: "Gamepad", path: "/work/game-dev", tooltip: "Godot projects" },
  { id: "graphic-design", label: "Design", icon: "Palette", path: "/work/graphic-design", tooltip: "Graphic + UI work" },
];
