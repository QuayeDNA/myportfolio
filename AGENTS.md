# Agent Instructions

## Critical: DO NOT remove `styled-components`

`sanity dev` (Sanity Studio v6) requires `styled-components` as a declared dependency in `package.json`. It is a peer dependency of `sanity` and `@sanity/vision`. Even if no app code imports it directly, **never delete it from `dependencies`** — doing so will break `npm run sanity:dev`.
