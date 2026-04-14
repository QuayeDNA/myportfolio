---
name: quaye-portfolio-component
description: >
  Skill for building individual UI components and layout primitives for David Quaye's
  brutalist editorial portfolio. Use this skill whenever the user asks to build, create,
  or update a specific component — buttons, cards, badges, pills, the masthead, ticker,
  footer, section header, stat blocks, project cards, skill items, or any other reusable
  UI element. Triggers for "build the masthead", "create a button component", "make the
  ticker", "write the ProjectCard", "build the nav", "make the AvailabilityBadge", etc.
---

# Quaye Portfolio — Component Skill

Build a single, reusable UI component in the brutalist editorial design system.

**Key rules before starting:**
- No `border-radius` — always `rounded-none`
- No `box-shadow` — always `shadow-none`
- No gradients — flat fills only
- Accent colour used sparingly — max 2–3× per full screen
- All Tailwind class names must map to tokens defined in `tokens.css`

---

## Component Library

### 1. Button

```tsx
// src/components/ui/Button.tsx
type ButtonVariant = "primary" | "ghost" | "accent";

interface ButtonProps {
  variant?: ButtonVariant;
  href?: string;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-paper border-2 border-ink hover:bg-accent hover:border-accent",
  ghost:   "bg-transparent text-ink border-2 border-ink hover:bg-paper-dark",
  accent:  "bg-accent text-white border-2 border-accent hover:bg-accent-hover hover:border-accent-hover",
};

const base = "font-mono text-[11px] uppercase tracking-widest px-6 py-3 rounded-none inline-block transition-colors duration-150 cursor-pointer";

export function Button({ variant = "primary", href, children, onClick, className = "" }: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (href) return <a href={href} className={cls}>{children}</a>;
  return <button onClick={onClick} className={cls}>{children}</button>;
}
```

Usage:
```tsx
<Button variant="primary" href="#work">View Work →</Button>
<Button variant="ghost" href="#contact">Let's Talk →</Button>
<Button variant="accent" href="mailto:hello@davidquaye.com">Send a message →</Button>
```

---

### 2. SectionHeader

```tsx
// src/components/layout/SectionHeader.tsx
interface SectionHeaderProps {
  number: string;   // e.g. "§ 01"
  title: string;    // e.g. "Selected Work"
  right?: string;   // e.g. "RECENT PROJECTS"
}

export function SectionHeader({ number, title, right }: SectionHeaderProps) {
  return (
    <div className="flex items-center gap-4 px-8 py-3.5 border-y-2 border-ink bg-paper-mid">
      <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
        {number}
      </span>
      <h2 className="font-display text-lg font-bold flex-shrink-0">{title}</h2>
      <div className="flex-1 h-px bg-[#bbb]" />
      {right && (
        <span className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
          {right}
        </span>
      )}
    </div>
  );
}
```

---

### 3. Masthead

```tsx
// src/components/layout/Masthead.tsx
import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

const navLinks = [
  { to: "/",           label: "Profile" },
  { to: "/projects",   label: "Work" },
  { to: "/experience", label: "Experience" },
  { to: "/education",  label: "Education" },
  { to: "/blog",       label: "Blog" },
  { to: "/resume",     label: "Résumé" },
  { to: "/contact",    label: "Contact" },
];

export function Masthead() {
  const [date, setDate] = useState("");

  useEffect(() => {
    const d = new Date();
    setDate(d.toLocaleDateString("en-GB", {
      weekday: "long", year: "numeric", month: "long", day: "numeric"
    }).toUpperCase());
  }, []);

  return (
    <header className="border-b-2 border-ink">
      {/* Top strip */}
      <div className="flex justify-between items-start px-8 pb-2 pt-2.5 border-b border-ink">
        <span className="font-mono text-[10px] tracking-widest text-ink-faint uppercase">
          Accra, Ghana · Est. 2019
        </span>
        <span className="font-mono text-[10px] tracking-wider text-ink-faint">
          {date}
        </span>
      </div>

      {/* Logo */}
      <div className="text-center px-8 pt-2">
        <NavLink to="/" className="font-display text-[clamp(42px,8vw,88px)] font-black leading-none tracking-tight">
          DAVID QUAYE
        </NavLink>
      </div>
      <p className="font-mono text-[10px] tracking-[0.18em] text-ink-faint text-center pb-2.5">
        Full-Stack Developer &amp; Designer — Portfolio
      </p>

      {/* Nav */}
      <nav className="border-t border-ink flex justify-center">
        {navLinks.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `font-mono text-[11px] uppercase tracking-widest px-6 py-2 border-r border-ink transition-colors duration-150 first:border-l
               ${isActive ? "bg-ink text-paper" : "text-ink hover:bg-ink hover:text-paper"}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
```

---

### 4. Ticker

```tsx
// src/components/layout/Ticker.tsx
const items = [
  "Available for freelance & full-time roles",
  "React · Next.js · Node.js · TypeScript",
  "UI/UX Design & Full-Stack Engineering",
  "Based in Accra, working globally",
  "5+ years building digital products",
  "Open to collaborations worldwide",
];

export function Ticker() {
  const doubled = [...items, ...items]; // seamless loop

  return (
    <div className="bg-ink border-b-2 border-ink overflow-hidden flex items-center">
      <span className="font-mono text-[10px] uppercase tracking-widest bg-accent text-white px-3.5 py-2 flex-shrink-0 border-r-2 border-accent">
        Latest
      </span>
      <div className="flex gap-16 px-8 py-2 animate-ticker whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="font-mono text-[10px] tracking-wider text-paper/80">
            <span className="text-accent">◆ </span>{item}
          </span>
        ))}
      </div>
    </div>
  );
}
```

Add to Tailwind (in global.css or tailwind config):
```css
@keyframes ticker {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.animate-ticker {
  animation: ticker 28s linear infinite;
}
```

---

### 5. AvailabilityBadge

```tsx
// src/components/ui/AvailabilityBadge.tsx
export function AvailabilityBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest px-3 py-1.5 border rounded-none"
      style={{
        color: "#4ADE80",
        background: "rgba(74,222,128,0.1)",
        borderColor: "rgba(74,222,128,0.3)"
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full bg-[#4ADE80]"
        style={{ animation: "pulse 2s ease-in-out infinite" }}
      />
      Open to new projects
    </span>
  );
}
```

CSS (global.css):
```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.3; }
}
```

---

### 6. TechPill

```tsx
// src/components/ui/TechPill.tsx
export function TechPill({ label }: { label: string }) {
  return (
    <span className="font-mono text-[10px] tracking-wider border border-ink px-2.5 py-1 rounded-none">
      {label}
    </span>
  );
}
```

---

### 7. StatBlock

```tsx
// src/components/ui/StatBlock.tsx
interface StatBlockProps {
  value: string;  // e.g. "12+"
  label: string;  // e.g. "Projects shipped"
}

export function StatBlock({ value, label }: StatBlockProps) {
  return (
    <div className="px-5 py-4 border-r border-ink last:border-r-0">
      <div className="font-display text-3xl font-black leading-none mb-1">{value}</div>
      <div className="font-mono text-[9px] uppercase tracking-widest text-ink-faint">{label}</div>
    </div>
  );
}
```

---

### 8. ProjectCard (sidebar)

```tsx
// src/components/ui/ProjectCard.tsx
interface ProjectCardProps {
  index: number;
  title: string;
  type: string;
  stack: string;
  href?: string;
}

export function ProjectCard({ index, title, type, stack, href }: ProjectCardProps) {
  return (
    <a
      href={href ?? "#"}
      className="block px-6 py-5 border-b border-ink last:border-b-0 hover:bg-paper-dark transition-colors duration-150 no-underline"
    >
      <div className="font-mono text-[10px] text-ink-faint mb-1.5">
        {String(index).padStart(2, "0")} ——
      </div>
      <h3 className="font-display text-lg font-bold leading-tight mb-1.5">{title}</h3>
      <div className="font-mono text-[9px] uppercase tracking-widest text-accent">
        {type} · {stack}
      </div>
    </a>
  );
}
```

---

### 9. Footer

```tsx
// src/components/layout/Footer.tsx
export function Footer() {
  return (
    <footer className="border-t border-ink px-8 py-5 flex justify-between items-center">
      <span className="font-mono text-[10px] tracking-wider text-ink-faint">
        © {new Date().getFullYear()} David Quaye. All rights reserved.
      </span>
      <span className="font-display text-xl font-black">DQ</span>
      <span className="font-mono text-[10px] tracking-wider text-ink-faint">
        Accra, Ghana
      </span>
    </footer>
  );
}
```

---

### 10. MainLayout

```tsx
// src/layouts/MainLayout.tsx
import { Masthead } from "../components/layout/Masthead";
import { Ticker } from "../components/layout/Ticker";
import { Footer } from "../components/layout/Footer";

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-paper font-body">
      <Masthead />
      <Ticker />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
```

---

## Anti-patterns — Never Do These

```tsx
// ❌ Wrong
<div className="rounded-lg shadow-md bg-gradient-to-r from-orange-400 to-red-500">
<button className="rounded-full">

// ✅ Correct
<div className="rounded-none shadow-none bg-accent">
<button className="rounded-none">
```