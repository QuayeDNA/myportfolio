# Agent Instructions

## Design authority

This project follows [DESIGN.md](./DESIGN.md), a brutalist system where type and negative space are the entire structure. No cards, no icons, no gradients, no synthesized shades, and exactly two interactions: a color shift and a font-weight shift. Any code or design decisions must conform to it.

## Browser automation

Use `agent-browser` for browser automation. Before the first use, run `agent-browser skills get core` and follow it. Prefer it over raw Playwright or built-in browser tools.

## Critical: DO NOT remove `styled-components`

`sanity dev` (Sanity Studio v6) requires `styled-components` as a declared dependency in `package.json`. It is a peer dependency of `sanity` and `@sanity/vision`. Even if no app code imports it directly, **never delete it from `dependencies`**; doing so will break `npm run sanity:dev`.
