# Contact Page — Design

## Overview

Rewrite the contact page to use real profile data, a ledger-style layout matching
the Works page, a contact form with proper state management (idle/loading/
success/error), and social links with inline SVG icons. The form submission
handler will be a no-op placeholder — ready to wire to Resend later.

## Data Sources

All values come from `src/data/content.ts` (`profile` object) and `src/data/data.ts`
(`contactInfo` object), never hardcoded:

| Field | Source | Value |
|-------|--------|-------|
| Email | `profile.email` | quayedavid245@gmail.com |
| Phone | `contactInfo.phone` | +233 592 078 372 |
| Location | `profile.location` | Greater Accra, Ghana |
| GitHub | `profile.socialLinks` | github.com/QuayeDNA |
| LinkedIn | `profile.socialLinks` | linkedin.com/in/david-quaye-dna |
| Instagram | `profile.socialLinks` (added) | instagram.com/dna-neat |

## Layout

- `PageReveal` with `title="CONTACT"` (matches ProfilePage, WorksPage, AboutPage)
- Content lives inside the `.page` wrapper automatically via MainLayout
- Sections separated by `--space-xl`

## Sections

### 1. Hero header

Display hero matching ProfilePage's weight-shift pattern:

```
GET IN TOUCH          ← font-display font-light, weight shifts to font-extrabold on hover
Have a project, question, or just want to say hi?  ← font-mono, small
```

Uses the same inline Tailwind: `font-display font-light leading-[0.9] tracking-[-0.02em] text-[clamp(2.5rem,8vw,5.5rem)] text-text transition-[font-weight] duration-[250ms] ease-[ease] hover:font-extrabold`

Subtitle below: `font-mono text-[0.85rem] text-text opacity-[var(--muted-opacity)]`

### 2. Contact details — ledger

A `section-label` ("Contact") followed by three ledger rows, each a clickable
link. Uses the existing `ledger-row` / `ledger-index` / `ledger-title` /
`ledger-meta` CSS classes from `tokens/ledger.css`.

| # | Label | Value | Action |
|---|-------|-------|--------|
| 01 | EMAIL | quayedavid245@gmail.com | `<a href="mailto:...">` |
| 02 | PHONE | +233 592 078 372 | `<a href="tel:...">` |
| 03 | LOCATION | Greater Accra, Ghana | plain text |

- Label goes in `ledger-title`, value in `ledger-meta`
- EMAIL / PHONE rows wrapped in `<a>` with correct href and hover color shift
- LOCATION row is plain text (no link, no hover color shift)

### 3. Social links — ledger

A `section-label` ("Social") followed by three ledger rows, each linking to
the external platform. Uses the same ledger-row classes with inline lucide icons.

| # | Platform | Icon | URL |
|---|----------|------|-----|
| 04 | GITHUB | lucide `Github` | https://github.com/QuayeDNA |
| 05 | LINKEDIN | lucide `Linkedin` | https://linkedin.com/in/david-quaye-dna |
| 06 | INSTAGRAM | lucide `Instagram` | https://instagram.com/dna-neat |

- Icons: 16px, `strokeWidth={2}`, colored `var(--text)`, sit inline with the platform name in the `ledger-title` area
- Links: `target="_blank" rel="noopener noreferrer"`
- On hover: `ledger-index` color shifts to `var(--accent)` (via existing CSS), title text shifts weight (existing)

### 4. Contact form

Uses existing `field` / `field-label` / `field-input` / `field-textarea` /
`field-error` CSS classes from `tokens/forms.css`.

A `section-label` ("Message") precedes the form.

Fields:
- **Name** (required) — text input, min 2 chars
- **Email** (required) — email input, valid format check
- **Subject** (optional) — text input
- **Message** (required) — textarea, 5 rows, min 10 chars

Layout: Name + Email in a 2-column grid on desktop (`grid-cols-2`), stacked on
mobile. Subject and Message full width.

Submit button: `btn-primary` with text "SEND MESSAGE". Disabled while sending.

### Form states

Managed via a `FormStatus` type union: `"idle" | "loading" | "success" | "error"`.

| State | UI |
|-------|----|
| `idle` | Empty form, submit enabled |
| `loading` | All fields disabled (`disabled` attr + `opacity: disabled-opacity`), button text → "SENDING...", button disabled |
| `success` | Form hidden. A success block shown instead: large display "MESSAGE SENT" + a `btn` link "SEND ANOTHER" that resets to idle |
| `error` | A `field-error`-styled message above the form ("Something went wrong. Please try again."). Form stays editable. |

For now, `loading` → `success` after a 1.5s simulated delay. The error state
can be triggered manually for testing but has no real API call yet.

### Validation

Inline validation on submit (not on keystroke):
- Name: required, `minLength(2)`
- Email: required, regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Subject: optional
- Message: required, `minLength(10)`

Invalid fields get a `field-error` span below them with the message.

## Responsive

- `<640px`: Name + Email stack (single column), form fills width
- All breakpoints: ledger rows adjust naturally via clamp padding
- Success/error states fill width
- Social icon + label stay on one line (`flex items-center gap-2`)

## Type Changes

Add Instagram to the `profile.socialLinks` array in `src/data/content.ts`:

```typescript
{ platform: "Instagram", url: "https://instagram.com/dna-neat" }
```

## What stays the same

- `App.tsx` route (`/contact`) — no change needed
- `PageReveal` — no changes
- `tokens/forms.css`, `tokens/buttons.css`, `tokens/ledger.css` — no changes
- `MainLayout` — no changes

## What gets removed

- The old `ContactPage.tsx` content (entire file rewritten)
- Hardcoded dummy email, location, and "links coming soon" text
- `max-w-2xl mx-auto px-4 py-16` wrapper
- `border-t-[3px]` divider (doesn't use design system token)

## Out of scope

- Actual Resend API integration (placeholder only)
- File uploads
- Captcha / bot protection
- Newsletter signup
