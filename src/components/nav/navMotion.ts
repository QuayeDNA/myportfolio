export type NavSpring = "tight" | "balanced" | "loose";

export const NAV_SPRINGS: NavSpring[] = ["tight", "balanced", "loose"];

interface SpringTween {
  duration: number;
  ease: string;
}

export const SPRING_TWEENS: Record<NavSpring, SpringTween> = {
  tight: { duration: 0.34, ease: "elastic.out(1, 0.72)" },
  balanced: { duration: 0.58, ease: "elastic.out(1, 0.58)" },
  loose: { duration: 0.86, ease: "elastic.out(1, 0.46)" },
};

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "work", label: "Work", href: "#work" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
];
