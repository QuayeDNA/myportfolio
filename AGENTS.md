# Working agreement for the design agent

Add this to `AGENTS.md`. It controls how you work. `DESIGN.md` controls what the brand is.

## Scope

1. Build only what the request names. One component, one section, or one change per request.
2. Never build a whole page unless the request says "build the whole page".
3. Do not add sections, tiles, features, pages, routes, content or animations that were not requested, even if they seem obviously useful. Mention an idea in one sentence at the end of your reply if you think it matters, and do not build it.
4. Do not refactor, rename or restyle anything outside the files the request touches.
5. A later request overrides an earlier one. If the owner changes their mind about something you built, change only that piece.

## When the request leaves design choices open

- If a missing detail would change the design (for example, how a navbar behaves), propose two or three short options and wait. Do not choose for the owner.
- If the missing detail is small and reversible, pick the simplest version, build it, and list your assumptions in the reply so they can be changed.
- Never decide anything that `DESIGN.md` marks Open.

## Using DESIGN.md

| Tier | What you do |
|---|---|
| **Locked** | Follow it. Do not change it without being asked. |
| **Default** | Use it unless the request says otherwise. No need to ask. |
| **Open** | Do not decide it. Propose options or ask. |

- Do not edit `DESIGN.md` unless asked. If you think it should change, say so in your reply.
- If a request conflicts with a Locked item, say so and ask before proceeding.

## Content

- Use real content from `src/data`. If it does not exist, use a visible placeholder that is clearly marked as a placeholder.
- Never invent facts, project names, statistics, brand copy, taglines or testimonials.

## Building

- Build new pieces so they can be reviewed in isolation (a component or the motion lab). Wire them into a page only when asked.
- Reuse existing tokens. If you need a new token, say so in the reply and add only that one.
- Accessibility is always on: visible focus, `prefers-reduced-motion`, contrast, real semantics, keyboard access.
- Run lint and the build before reporting. Do not describe how something looks unless you have actually rendered it.

## Replies

Keep the reply short:

1. What you added or changed (file names).
2. What you assumed.
3. Anything you noticed but did not touch.

Do not summarize the design system back to the owner, and do not suggest a long list of next steps.

## Request template

> Build the **[component]**. It should **[what it does and shows]**. Behavior: **[hover, click, responsive]**. Use **[tokens or faces if you care]**. Build only this, and do not wire it into a page.

## Known gaps to fix only when touching these files

- Animated wordmark label and divider sizes (`0.58`, `0.62`) differ from the static lockup (`0.55`, `0.6`).
- The wordmark swell starts at Rubik 300. Use 400, or extend the face.
- The animated wordmark measures widths before `document.fonts.ready`.
- Intro skip control fades to 0.45 opacity, which fails contrast.
- The intro overlay uses `role="presentation"` on a container with a real button.
- The determinate loader has no live region.
- The indeterminate loader loops with no pause or fallback.
- Logo geometry is duplicated across the public assets. Rebuild them from `monogramPaths.ts`.