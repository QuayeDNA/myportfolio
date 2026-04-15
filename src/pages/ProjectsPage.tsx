/**
 * ProjectsPage.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Layout: Newspaper-spread model
 *   LEFT  — Project index roll with category filter tabs + numbered entries
 *   RIGHT — Live detail spread: updates on select/hover, shows preview
 *           mock, stack, links, pull-stat, and ghosted index number
 *
 * UX interactions:
 *   • Category tabs filter the index list (All / Web / Mobile / Game / Design / Full Stack)
 *   • Clicking a project "opens" it in the detail panel (selected state)
 *   • Hovering a non-selected project previews it in the panel (preview state)
 *   • Mouse leave on index reverts panel to selected (or first) project
 *   • Ghost number behind the detail panel changes per active project
 *   • All data sourced from portfolioData.ts
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SectionHeader } from "../components/layout/SectionHeader";
import { useReveal } from "../hooks/useReveal";
import { projects, type ProjectCategory } from "../data/portfolioData";

// ─── TYPES ────────────────────────────────────────────────────────────────────

type Project = (typeof projects)[number];

type FilterCategory = "all" | ProjectCategory;

// ─── CONSTANTS ────────────────────────────────────────────────────────────────

const CATEGORY_TABS: { id: FilterCategory; label: string }[] = [
  { id: "all",       label: "All Work"  },
  { id: "fullstack", label: "Full Stack" },
  { id: "web",       label: "Web"       },
  { id: "mobile",    label: "Mobile"    },
  { id: "game",      label: "Game Dev"  },
  { id: "design",    label: "Design"    },
];

const CATEGORY_LABEL: Record<string, string> = {
  web:       "Web Development",
  mobile:    "Mobile Application",
  game:      "Game Development",
  design:    "Design",
  fullstack: "Full-Stack Application",
};

// Visual accent strip per category
const CATEGORY_ACCENT: Record<string, string> = {
  web:       "#C8521A", // brand accent
  mobile:    "#2563EB", // blue
  game:      "#7C3AED", // violet
  design:    "#DB2777", // pink
  fullstack: "#C8521A", // brand accent
};

// Mock "preview" colour palette per project — editorial placeholder fills
const PROJECT_PREVIEW_COLORS: Record<string, { bg: string; stripe: string }> = {
  elms:           { bg: "#1A2035", stripe: "#C8521A" },
  "campus-guide": { bg: "#0F2027", stripe: "#2563EB" },
  "ecommerce-data": { bg: "#1C1C1C", stripe: "#C8521A" },
  "biz-card":     { bg: "#1A1530", stripe: "#7C3AED" },
};

// ─── MOCK PREVIEW VISUAL ──────────────────────────────────────────────────────

function ProjectPreview({ project }: { project: Project }) {
  const colors = PROJECT_PREVIEW_COLORS[project.id] ?? { bg: "#1A1A1A", stripe: "#C8521A" };
  const isMobile = project.category === "mobile";

  if (isMobile) {
    // Phone mockup
    return (
      <div className="flex items-center justify-center w-full h-full p-6">
        <div
          className="relative flex flex-col"
          style={{
            width: 160,
            height: 290,
            background: "#111",
            border: "3px solid #333",
            borderRadius: 24,
            overflow: "hidden",
          }}
        >
          {/* Notch */}
          <div style={{ height: 28, background: "#000", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 60, height: 10, background: "#222", borderRadius: 6 }} />
          </div>
          {/* Screen */}
          <div style={{ flex: 1, background: colors.bg, padding: 10, display: "flex", flexDirection: "column", gap: 6 }}>
            {/* Header bar */}
            <div style={{ height: 20, background: colors.stripe, opacity: 0.9, borderRadius: 2 }} />
            {/* Rows */}
            {[70, 55, 80, 60, 45].map((w, i) => (
              <div key={i} style={{ height: 8, background: "rgba(255,255,255,0.12)", width: `${w}%`, borderRadius: 2 }} />
            ))}
            {/* Card */}
            <div style={{ marginTop: 8, padding: 8, background: "rgba(255,255,255,0.06)", borderRadius: 4 }}>
              <div style={{ height: 8, background: colors.stripe, opacity: 0.7, width: "80%", borderRadius: 2, marginBottom: 6 }} />
              <div style={{ height: 6, background: "rgba(255,255,255,0.1)", width: "60%", borderRadius: 2 }} />
            </div>
          </div>
          {/* Home indicator */}
          <div style={{ height: 24, background: "#000", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 40, height: 4, background: "#444", borderRadius: 4 }} />
          </div>
        </div>
      </div>
    );
  }

  // Browser / desktop mockup
  return (
    <div className="w-full h-full p-5 flex flex-col gap-0">
      {/* Browser chrome */}
      <div style={{ background: "#2A2A2A", borderBottom: "1px solid #444", padding: "7px 10px", display: "flex", alignItems: "center", gap: 6 }}>
        <div style={{ width: 9, height: 9, borderRadius: "50%", background: "#FF5F57" }} />
        <div style={{ width: 9, height: 9, borderRadius: "50%", background: "#FEBC2E" }} />
        <div style={{ width: 9, height: 9, borderRadius: "50%", background: "#28C840" }} />
        <div style={{ flex: 1, marginLeft: 8, height: 16, background: "#1A1A1A", borderRadius: 3 }} />
      </div>
      {/* Screen content */}
      <div style={{ flex: 1, background: colors.bg, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Nav stripe */}
        <div style={{ height: 32, background: colors.stripe, opacity: 0.85, display: "flex", alignItems: "center", gap: 12, padding: "0 14px" }}>
          {[40, 30, 35].map((w, i) => (
            <div key={i} style={{ height: 7, width: w, background: "rgba(255,255,255,0.6)", borderRadius: 2 }} />
          ))}
        </div>
        {/* Body */}
        <div style={{ flex: 1, padding: 14, display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ height: 14, background: "rgba(255,255,255,0.18)", width: "50%", borderRadius: 2 }} />
          <div style={{ height: 7, background: "rgba(255,255,255,0.09)", width: "80%", borderRadius: 2 }} />
          <div style={{ height: 7, background: "rgba(255,255,255,0.09)", width: "65%", borderRadius: 2 }} />
          <div style={{ height: 7, background: "rgba(255,255,255,0.09)", width: "70%", borderRadius: 2 }} />
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            {[1, 2, 3].map((i) => (
              <div key={i} style={{ flex: 1, height: 52, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 3 }} />
            ))}
          </div>
          <div style={{ height: 26, background: colors.stripe, opacity: 0.75, borderRadius: 2, width: 80, marginTop: 4 }} />
        </div>
      </div>
    </div>
  );
}

// ─── DETAIL PANEL ─────────────────────────────────────────────────────────────

function DetailPanel({
  project,
  index,
  isPreview,
}: {
  project: Project;
  index: number;
  isPreview: boolean;
}) {
  const accentColor = CATEGORY_ACCENT[project.category] ?? "#C8521A";
  const prevRef = useRef<Project>(project);
  const [displayed, setDisplayed] = useState(project);
  const [fade, setFade] = useState(true);

  // Animate between projects
  useEffect(() => {
    if (project.id === prevRef.current.id) return;
    setFade(false);
    const t = setTimeout(() => {
      setDisplayed(project);
      prevRef.current = project;
      setFade(true);
    }, 180);
    return () => clearTimeout(t);
  }, [project]);

  return (
    <div className="relative h-full flex flex-col overflow-hidden border-l-2 border-ink">

      {/* Ghost index number — typographic depth */}
      <div
        className="pointer-events-none absolute right-0 bottom-0 select-none leading-none font-display font-black text-ink/[0.04] z-0"
        style={{ fontSize: "clamp(140px, 18vw, 240px)", lineHeight: 0.85 }}
        aria-hidden="true"
      >
        {String(index + 1).padStart(2, "0")}
      </div>

      {/* Preview state indicator */}
      {isPreview && (
        <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-center border-b border-ink-faint/30 bg-paper-mid/80 py-1.5">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-faint">
            Previewing — click to open
          </span>
        </div>
      )}

      {/* Content */}
      <div
        className="relative z-10 flex flex-col h-full"
        style={{
          opacity: fade ? 1 : 0,
          transition: "opacity 180ms ease",
        }}
      >
        {/* Category + year strip */}
        <div
          className="flex items-center justify-between px-7 py-3 border-b-2 border-ink"
          style={{ borderLeft: `4px solid ${accentColor}` }}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
            {CATEGORY_LABEL[displayed.category] ?? displayed.category}
          </span>
          <span className="font-mono text-[10px] tracking-wider text-ink-faint">
            {displayed.year}
          </span>
        </div>

        {/* Project name */}
        <div className="px-7 pt-6 pb-4 border-b border-ink/20">
          {displayed.featured && (
            <span
              className="mb-3 inline-block font-mono text-[9px] uppercase tracking-[0.2em] px-2.5 py-1 text-white"
              style={{ background: accentColor }}
            >
              Featured
            </span>
          )}
          <h2 className="font-display text-[clamp(22px,2.8vw,36px)] font-black leading-[1.1] text-ink">
            {displayed.name}
          </h2>
        </div>

        {/* Mock preview */}
        <div
          className="border-b-2 border-ink overflow-hidden"
          style={{ height: 200, background: "#111", flexShrink: 0 }}
        >
          <ProjectPreview project={displayed} />
        </div>

        {/* Description */}
        <div className="px-7 py-5 border-b border-ink/20 flex-shrink-0">
          <p className="font-body text-sm leading-relaxed text-ink-muted">
            {displayed.description}
          </p>
        </div>

        {/* Stack pills */}
        <div className="px-7 py-4 border-b border-ink/20 flex-shrink-0">
          <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.16em] text-ink-faint">
            Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {displayed.stack.map((tech) => (
              <span
                key={tech}
                className="border border-ink bg-paper px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="px-7 py-5 mt-auto flex flex-wrap gap-3">
          {displayed.github && (
            <a
              href={displayed.github}
              target="_blank"
              rel="noreferrer"
              className="border-2 border-ink bg-ink px-5 py-2.5 font-mono text-[10px] uppercase tracking-widest text-paper transition-colors duration-150 hover:border-accent hover:bg-accent"
            >
              View Code →
            </a>
          )}
          {displayed.live && (
            <a
              href={displayed.live}
              target="_blank"
              rel="noreferrer"
              className="border-2 border-ink bg-transparent px-5 py-2.5 font-mono text-[10px] uppercase tracking-widest text-ink transition-colors duration-150 hover:bg-paper-dark"
            >
              Open Live →
            </a>
          )}
          {!displayed.github && !displayed.live && (
            <span className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
              Private project
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── PROJECT ROW (index entry) ────────────────────────────────────────────────

function ProjectRow({
  project,
  rowIndex,
  globalIndex,
  isSelected,
  onSelect,
  onHover,
  onLeave,
}: {
  project: Project;
  rowIndex: number;      // visible position in filtered list
  globalIndex: number;   // position in full projects list
  isSelected: boolean;
  onSelect: (p: Project, idx: number) => void;
  onHover: (p: Project, idx: number) => void;
  onLeave: () => void;
}) {
  const accentColor = CATEGORY_ACCENT[project.category] ?? "#C8521A";

  return (
    <button
      className={`group w-full text-left border-b-2 border-ink transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        isSelected ? "bg-ink" : "bg-paper hover:bg-paper-mid"
      }`}
      onClick={() => onSelect(project, globalIndex)}
      onMouseEnter={() => onHover(project, globalIndex)}
      onMouseLeave={onLeave}
      aria-pressed={isSelected}
      aria-label={`Open ${project.name}`}
    >
      <div className="flex items-start gap-4 p-5">
        {/* Row number */}
        <span
          className={`mt-0.5 font-mono text-xs leading-none tabular-nums transition-colors ${
            isSelected ? "text-paper/40" : "text-ink-faint"
          }`}
        >
          {String(rowIndex + 1).padStart(2, "0")}
        </span>

        {/* Main info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            {/* Category accent pip */}
            <span
              className="inline-block w-1.5 h-1.5 rounded-none flex-shrink-0"
              style={{ background: isSelected ? accentColor : accentColor, opacity: isSelected ? 1 : 0.5 }}
            />
            <span
              className={`font-mono text-[9px] uppercase tracking-[0.14em] transition-colors ${
                isSelected ? "text-paper/50" : "text-ink-faint"
              }`}
            >
              {project.category === "fullstack" ? "Full Stack" : project.category}
            </span>
            {project.featured && (
              <span
                className="font-mono text-[8px] uppercase tracking-[0.14em] px-1.5 py-0.5"
                style={{
                  background: isSelected ? "rgba(200,82,26,0.3)" : "rgba(200,82,26,0.15)",
                  color: isSelected ? "#F4A070" : accentColor,
                }}
              >
                Featured
              </span>
            )}
          </div>

          <h3
            className={`font-display text-lg font-black leading-tight transition-colors ${
              isSelected ? "text-paper" : "text-ink group-hover:text-accent"
            }`}
          >
            {project.shortName}
          </h3>

          <p
            className={`mt-1 font-mono text-[9px] leading-relaxed transition-colors line-clamp-1 ${
              isSelected ? "text-paper/40" : "text-ink-faint"
            }`}
          >
            {project.stack.slice(0, 3).join(" · ")}
            {project.stack.length > 3 ? ` · +${project.stack.length - 3}` : ""}
          </p>
        </div>

        {/* Year + arrow */}
        <div className="flex flex-col items-end gap-1 flex-shrink-0">
          <span
            className={`font-mono text-[9px] tabular-nums transition-colors ${
              isSelected ? "text-paper/40" : "text-ink-faint"
            }`}
          >
            {project.year}
          </span>
          <span
            className={`font-mono text-base leading-none transition-all duration-150 ${
              isSelected
                ? "text-paper translate-x-0"
                : "text-ink-faint group-hover:translate-x-1 group-hover:text-accent"
            }`}
          >
            →
          </span>
        </div>
      </div>
    </button>
  );
}

// ─── PROJECTS PAGE ────────────────────────────────────────────────────────────

export function ProjectsPage() {
  const pageReveal = useReveal<HTMLDivElement>();

  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const [selectedProject, setSelectedProject] = useState<Project>(
    projects.find((p) => p.featured) ?? projects[0]
  );
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);
  const indexRef = useRef<HTMLDivElement>(null);

  // Filtered list
  const filtered = useMemo(
    () =>
      activeFilter === "all"
        ? [...projects]
        : projects.filter((p) => p.category === activeFilter),
    [activeFilter]
  );

  // When filter changes, select first in new list
  useEffect(() => {
    if (filtered.length > 0) {
      const first = filtered[0];
      const globalIdx = projects.findIndex((p) => p.id === first.id);
      setSelectedProject(first);
      setSelectedIndex(globalIdx);
      setHoveredProject(null);
    }
  }, [filtered]);

  const handleSelect = useCallback((project: Project, globalIdx: number) => {
    setSelectedProject(project);
    setSelectedIndex(globalIdx);
    setHoveredProject(null);
  }, []);

  const handleHover = useCallback((project: Project, globalIdx: number) => {
    setHoveredProject(project);
    setHoveredIndex(globalIdx);
  }, []);

  const handleLeave = useCallback(() => {
    setHoveredProject(null);
  }, []);

  // Panel shows hover preview or selected project
  const panelProject = hoveredProject ?? selectedProject;
  const panelIndex   = hoveredProject ? hoveredIndex : selectedIndex;
  const isPreview    = hoveredProject !== null && hoveredProject.id !== selectedProject.id;

  // Stats row
  const stats = [
    { value: String(projects.length), label: "Total projects" },
    { value: String(projects.filter((p) => p.featured).length), label: "Featured" },
    { value: String(new Set(projects.map((p) => p.category)).size), label: "Categories" },
    { value: projects.map((p) => p.stack).flat().filter((v, i, a) => a.indexOf(v) === i).length + "+", label: "Technologies" },
  ];

  return (
    <div className="w-full bg-paper">
      <SectionHeader number="§ 02" title="Selected Work" right="ALL PROJECTS" />

      {/* ── STATS STRIP ───────────────────────────────────────────────────── */}
      <div className="grid grid-cols-4 border-b-2 border-ink">
        {stats.map(({ value, label }, i) => (
          <div
            key={label}
            className={`px-6 py-4 ${i < stats.length - 1 ? "border-r border-ink" : ""}`}
          >
            <p className="font-display text-3xl font-black leading-none text-ink mb-1">{value}</p>
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-faint">{label}</p>
          </div>
        ))}
      </div>

      {/* ── CATEGORY FILTER TABS ──────────────────────────────────────────── */}
      <div className="flex border-b-2 border-ink overflow-x-auto">
        {CATEGORY_TABS.map((tab) => {
          const count = tab.id === "all"
            ? projects.length
            : projects.filter((p) => p.category === tab.id).length;
          if (count === 0 && tab.id !== "all") return null;
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`flex-shrink-0 flex items-center gap-2 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] border-r border-ink transition-colors duration-150 ${
                isActive
                  ? "bg-ink text-paper"
                  : "bg-paper text-ink-faint hover:bg-paper-mid hover:text-ink"
              }`}
            >
              {tab.label}
              <span
                className={`font-mono text-[9px] px-1.5 py-0.5 ${
                  isActive ? "bg-accent text-white" : "bg-paper-dark text-ink-faint"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── MAIN SPREAD ───────────────────────────────────────────────────── */}
      <div
        ref={pageReveal.ref as React.RefObject<HTMLDivElement>}
        className={`reveal ${pageReveal.isVisible ? "visible" : ""} grid border-b-2 border-ink`}
        style={{ gridTemplateColumns: "1fr 1fr", minHeight: 560 }}
      >
        {/* LEFT — Project index roll */}
        <div ref={indexRef} className="border-r-2 border-ink overflow-y-auto" style={{ maxHeight: 640 }}>
          {/* Column header */}
          <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-2.5 bg-paper-mid border-b border-ink">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-faint">
              {filtered.length} project{filtered.length !== 1 ? "s" : ""}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-faint">
              {activeFilter === "all" ? "All categories" : CATEGORY_LABEL[activeFilter]}
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="flex items-center justify-center p-12">
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                No projects in this category yet.
              </p>
            </div>
          ) : (
            filtered.map((project, rowIndex) => {
              const globalIndex = projects.findIndex((p) => p.id === project.id);
              return (
                <ProjectRow
                  key={project.id}
                  project={project}
                  rowIndex={rowIndex}
                  globalIndex={globalIndex}
                  isSelected={selectedProject.id === project.id && !hoveredProject}
                  onSelect={handleSelect}
                  onHover={handleHover}
                  onLeave={handleLeave}
                />
              );
            })
          )}

          {/* Footer note */}
          <div className="px-5 py-4 border-t border-ink/20 bg-paper-mid">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-faint">
              More projects available on{" "}
              <a
                href="https://github.com/QuayeDNA"
                target="_blank"
                rel="noreferrer"
                className="text-ink hover:text-accent underline underline-offset-2 transition-colors"
              >
                GitHub ↗
              </a>
            </p>
          </div>
        </div>

        {/* RIGHT — Detail spread */}
        <DetailPanel
          project={panelProject}
          index={panelIndex}
          isPreview={isPreview}
        />
      </div>

      {/* ── ALL PROJECTS GRID (full listing below the spread) ─────────────── */}
      <SectionHeader number="§ 02.1" title="Full Archive" right="ALL ENTRIES" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-b-2 border-ink">
        {projects.map((project, i) => {
          const accentColor = CATEGORY_ACCENT[project.category] ?? "#C8521A";
          return (
            <a
              key={project.id}
              href={project.github ?? "#"}
              target={project.github ? "_blank" : undefined}
              rel="noreferrer"
              className="group relative flex flex-col border-b-2 border-r-2 border-ink p-6 transition-colors duration-150 hover:bg-paper-mid no-underline"
            >
              {/* Top row: number + category dot */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-ink-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className="font-mono text-[9px] uppercase tracking-[0.14em] px-2 py-0.5"
                  style={{ background: `${accentColor}18`, color: accentColor }}
                >
                  {project.category === "fullstack" ? "Full Stack" : project.category}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display text-xl font-black leading-tight text-ink mb-2 group-hover:text-accent transition-colors">
                {project.shortName}
              </h3>

              {/* Description */}
              <p className="font-body text-sm leading-relaxed text-ink-muted mb-4 flex-1 line-clamp-3">
                {project.description}
              </p>

              {/* Stack */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[9px] uppercase tracking-[0.1em] border border-ink/40 px-2 py-0.5 text-ink-faint"
                  >
                    {tech}
                  </span>
                ))}
                {project.stack.length > 4 && (
                  <span className="font-mono text-[9px] text-ink-faint px-1 py-0.5">
                    +{project.stack.length - 4}
                  </span>
                )}
              </div>

              {/* Arrow */}
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint group-hover:text-accent transition-colors">
                  {project.github ? "View code" : "Private"}
                </span>
                <span className="font-mono text-sm text-ink-faint group-hover:text-accent group-hover:translate-x-1 transition-all">
                  →
                </span>
              </div>

              {/* Featured flag */}
              {project.featured && (
                <div
                  className="absolute top-0 right-0 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-white"
                  style={{ background: accentColor }}
                >
                  ★
                </div>
              )}
            </a>
          );
        })}
      </div>
    </div>
  );
}