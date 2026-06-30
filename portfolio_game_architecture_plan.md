# Interactive pixel art portfolio — architecture & build plan

## Concept

A 2D pixel art portfolio presented as a single, linear horizontal scene: a street the visitor walks along. Buildings placed in chronological order represent chapters of your life and career. Walking up to a building and interacting with it opens a panel with the story for that chapter, plus relevant portfolio content (projects, skills, links). The walk ends at a final building that doubles as your real contact point.

Built entirely as a static web export — no backend server required.

---

## Story arc (level beats)

The actual level can have as many buildings as you want, but the core arc looks like this:

| Order | Building | Story beat |
|---|---|---|
| 1 | Library | Discovered a love of drawing, copying pictures from books |
| 2 | Game arcades / game centres | Fell in love with games across NES, SNES, Sega, N64, PS, Xbox |
| 3 | Internet cafe | Learned the internet, then started learning to code (~2006–2010) |
| 4 | (additional, optional) Workshop / desk | Self-taught progression: HTML → complex web apps |
| 5 | Today / studio | Where you are now — this portfolio is the proof of the dream |

Each building needs:
- A short narrative text block (the "story" side)
- Any real portfolio content to surface there (project links, screenshots, skills list)

---

## Experience flow

1. **Title screen** — name/logo, single "start" prompt, no menu maze.
2. **Spawn** — player appears at the far left of the street (start of the story).
3. **The walk** — camera follows the player; buildings appear left to right in chronological order. An "interact" prompt appears when in range.
4. **Interaction** — entering a building pauses movement and opens a UI overlay with that chapter's text and content.
5. **The end** — the final building is the payoff: real project work and a way to make contact.
6. **Escape hatch** — a small, always-visible "skip to resume" link for visitors who want the fast path instead of the walk.

---

## Godot scene architecture

Everything lives in a single scene file, `Main.tscn`, split into two logical regions:

**World**
- `TileMap` — the street: ground, sidewalk, decoration
- `CharacterBody2D` (player) with `AnimatedSprite2D` + `CollisionShape2D`, and a `Camera2D` as a child (set `limit_left` / `limit_right` to the level bounds)
- One `Area2D` + `CollisionShape2D` per building, placed in order, each with an exported `story_id` (e.g. `"library"`) — the trigger logic is identical for every building, only the id changes
- Optional: `ParallaxBackground` with a couple of `ParallaxLayer` children for depth (sky, distant buildings, foreground)

**UI overlay**
- `CanvasLayer` (screen-space, ignores camera) containing a `Control` panel
- `RichTextLabel` for story text, `TextureRect` for any project screenshots, a close action that hands control back to the player

**Content data**
- Story and portfolio content lives in plain JSON or `.tres` Resource files, mapped by `story_id` — never hardcoded into scripts. This means you can rewrite a chapter without touching code.

---

## Tech stack

| Stage | Tool | Notes |
|---|---|---|
| Engine | Godot 4 (GDScript) | Single project, single scene |
| Pixel art & animation | Aseprite | Sprite sheets exported into Godot's TileSet |
| Level layout | Godot's built-in TileMap editor | No external tool needed — Tiled is unnecessary once you're in Godot |
| Story/portfolio content | JSON or `.tres` Resources | Decoupled from code |
| Audio | jsfxr / Bfxr for SFX, a looping ambient track | Footsteps, ambient loop, interact chime |
| Version control | Git + GitHub | Enables auto-deploy on push |
| Export | Godot Web export (HTML5/WASM) | Disable **Threads** — avoids needing special cross-origin headers from your host |
| Hosting | Netlify, Vercel, or GitHub Pages | Static files, free tier, custom domain, HTTPS |
| Optional mirror | itch.io | Secondary discovery channel for the game itself |
| Optional analytics | Privacy-friendly (e.g. Plausible/Fathom) | See where visitors stop walking |

---

## Build roadmap

### Phase 1 — Planning (no engine open yet)
- [ ] Write the full script: what every building says, in order
- [ ] List the actual portfolio content each building needs (project, case study, contact details)
- [ ] Sketch the street on paper: building order, spacing, where "today" sits
- [ ] Lock visual constraints: tile size, palette, target resolution

### Phase 2 — Prototype (prove the mechanic, ugly is fine)
- [ ] New Godot project, gray rectangles standing in for buildings
- [ ] Player movement, camera with limits, one working trigger zone opening a placeholder panel
- [ ] Confirm the full loop: walk → trigger → open → close → keep walking

### Phase 3 — Build (the long phase)
- [ ] Real pixel art: player animations, building sprites, background/parallax layers
- [ ] Data-driven story system (JSON/Resource → UI panel)
- [ ] All building triggers wired with the same reusable script
- [ ] Audio: footsteps, ambient track, interact chime
- [ ] "Skip to resume" UI element

### Phase 4 — Ship
- [ ] Web export with Threads off
- [ ] Push to GitHub, connect to Netlify/Vercel for auto-deploy on push
- [ ] Playtest on a few browsers and a phone before calling it done
- [ ] Optional: mirror to itch.io, add lightweight analytics

---

## Hosting & deployment notes

- The exported game is plain static files — no backend server needed for the core experience.
- If a contact form is added later, use a serverless function (Netlify/Vercel) or a service like Formspree rather than running your own backend.
- Keep audio compressed and avoid loading anything unnecessary up front — load time matters more for a portfolio than for a typical game, since the visitor didn't necessarily choose to be there.
