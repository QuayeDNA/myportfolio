# Content Data Reconciliation Design

**Date:** 2026-07-07
**Status:** Draft

## Objective

Rewrite `src/data/content.ts` — replace all dummy/abstract portfolio content with real data reconciled from `src/data/resume-data.ts` and `src/data/project-data.ts`. Keep the existing TypeScript types and filter helper functions so all consumers (DisciplinePortfolio, landing components, etc.) continue working unchanged. Redesign language and tone for consistency across all three modes (`software-dev`, `graphic-design`, `game-dev`).

## Files Affected

| File | Action |
|---|---|
| `src/data/content.ts` | Rewrite all data values (types/functions unchanged) |
| `src/data/data.ts` | No change (nav, services, etc. live here) |
| `src/data/resume-data.ts` | No change (resume page source) |
| `src/data/project-data.ts` | No change (project detail source) |

## Source of Truth Rules

1. **`resume-data.ts`** is authoritative for: contact info, education, work experience, certifications, skills (categories + lists)
2. **`project-data.ts`** is authoritative for: projects, technologies per project
3. **`data.ts`** is authoritative for: navigation items, services, contact info (phone/email cross-referenced with resume)
4. Content that has no real backing (game-dev education, abstract projects, demo blog posts) is either omitted or kept minimal

## Data Mapping

### Profile
| Field | Source | Value |
|---|---|---|
| name | resume-data | `"David Quaye"` (formatted, not all-caps) |
| headline | resume-data | `"Full-Stack Developer & UI/UX Designer"` |
| bio | resume-data summary | Rewritten in direct tone (see Tone section) |
| location | resume-data | `"Greater Accra, Ghana"` |
| email | data.ts / resume-data | `"quayedavid245@gmail.com"` |
| socialLinks | resume-data / data.ts | GitHub + LinkedIn |
| modePortals | existing structure | All 3 modes kept with honest taglines |

### Education
| Entry | Institution | Mode | Status |
|---|---|---|---|
| BSc Information Technology | TTU | software-dev | Completed |
| HND Information Technology | TTU | software-dev | Completed |
| AWS Certified Cloud Practitioner | AWS | software-dev | Completed |
| Python Essentials | Cisco Networking Academy | software-dev | Completed |
| React Developer Certification | FreeCodeCamp | software-dev | Completed |

No game-dev or graphic-design education entries.

### Experience
| Role | Company | Duration | Mode |
|---|---|---|---|
| Freelance Full-Stack Developer | Self-Employed | 2025–Present | software-dev |
| Frontend Developer | Amalitech Ghana | 2024–2025 | software-dev |
| Teaching Assistant, Software Engineering | IPMC | 2022–2023 | software-dev |
| Graphic Design Teaching Assistant | Kids Seminar Program | 2021–2022 | graphic-design |

No game-dev experience.

### Projects

**software-dev** (9): Portfolio v2, ELMS, Mobile Data E-commerce, Counseling Platform, Digital Business Card, Financial Literacy App, Campus Guide, Classroom Booking, Exam Logistics System

**graphic-design** (8): Coffee Shop UI, Nature Vector Art, Food Flyer, Music Festival Poster, Digital Art Composition, Restaurant Branding, Social Media Campaign, Analytics Dashboard UI, App Icon Collection

**game-dev** (2): Unity Prefabs Library, Colonial Africa Roguelike

Each project mapped to content.ts `Project` type: `_id` derived from project-data id, `slug` created from title, `description` converted to RichTextBlock array, `liveUrl`/`githubUrl` mapped to `links[]`.

### Skills

**software-dev**: React, TypeScript, Node.js, PostgreSQL, MongoDB, Firebase, Express.js, Angular, Vue.js, Tailwind CSS, HTML5/CSS3, Git, Docker, AWS, React Native, REST APIs

**graphic-design**: Figma, Adobe XD, Photoshop, Illustrator, Inkscape, Canva, Adobe Creative Suite, Typography

**game-dev**: Unity, C#, Blender, 3D Modeling, Procedural Generation, Shader Graph, Game Design

Proficiency (1–5) assigned based on usage frequency across projects and real experience.

### Blog Posts

`BlogPost` type and `getBlogPosts()` / `getBlogPostBySlug()` kept in file. `blogPosts` array set to empty `[]`.

## Tone & Language Guidelines

- **Direct over corporate**: "Built 10+ web applications" not "Results-driven developer with proven track record of delivering"
- **Specific over generic**: Named projects, concrete technologies, actual numbers
- **Honest over aspirational**: Game-dev content limited to what's been built
- **Consistent voice**: First-person for bio/bylines, third-person for project descriptions
- **African-rooted**: Location and context acknowledged naturally, not as a feature
- **No filler**: Drop "passionate", "enthusiastic", "driven", "dedicated"

## Spec Self-Review

- [x] No placeholders — all data sourced from real files
- [x] Internal consistency — no conflicting info across sections
- [x] Scope focused — single file rewrite, no consumer changes needed
- [x] No ambiguity — each field has explicit source of truth
