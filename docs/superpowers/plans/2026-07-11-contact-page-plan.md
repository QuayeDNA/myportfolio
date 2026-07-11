# Contact Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rewrite the Contact page with real profile data, ledger-style layout, social links with icons, and a form with proper state management (idle/loading/success/error).

**Architecture:** Single-page rewrite of `ContactPage.tsx` using existing design tokens (ledger.css, forms.css, buttons.css), lucide-react for social icons, and `useState` for form state. Contact data comes from `content.ts` profile object plus a new Instagram entry. No new CSS files needed — all styling uses existing primitives + Tailwind utilities.

**Tech Stack:** React, Tailwind CSS, lucide-react, React Router, Vite

**Design Authority:** `DESIGN.md` — no cards, no gradients, no synthesized shades. Two interactions: color shift (200ms) and font-weight shift (250ms). Forms use `field` / `field-input` / `field-textarea` / `field-label` / `field-error` classes from `tokens/forms.css`. Buttons use `btn` and `btn-primary` from `tokens/buttons.css`. Ledger rows use `ledger-row` / `ledger-index` / `ledger-title` / `ledger-meta` from `tokens/ledger.css`.

## Global Constraints

- All styling uses `--space-*` tokens, `--muted-opacity`, `--rule-width`, `--rule-width-hairline`, `--font-display`, `--font-mono` — never raw Tailwind spacing/color utilities where a token exists.
- Icons from `lucide-react` are allowed for social platform logos (user override of DESIGN.md's no-icons rule).
- All contact data from `profile` object in `content.ts` — no hardcoded dummy values.
- Form submission is a simulated placeholder (1.5s delay → success). No Resend API call yet.
- Every `<a>` with external URL must have `target="_blank" rel="noopener noreferrer"`.
- Respect `prefers-reduced-motion: reduce` on all transitions.

---

### Task 1: Add Instagram to profile data

**Files:**
- Modify: `src/data/content.ts:118-121`

**Interfaces:**
- Consumes: nothing
- Produces: `profile.socialLinks` now includes Instagram

- [ ] **Step 1: Add Instagram entry**

Add Instagram after LinkedIn in the `socialLinks` array:

```typescript
  socialLinks: [
    { platform: "GitHub", url: "https://github.com/QuayeDNA" },
    { platform: "LinkedIn", url: "https://linkedin.com/in/david-quaye-dna" },
    { platform: "Instagram", url: "https://instagram.com/dna-neat" },
  ],
```

- [ ] **Step 2: Verify types compile**

Run: `npx tsc --noEmit`
Expected: no output (clean)

- [ ] **Step 3: Commit**

```bash
git add src/data/content.ts
git commit -m "feat(data): add Instagram to profile social links"
```

---

### Task 2: Rewrite ContactPage.tsx

**Files:**
- Rewrite: `src/pages/ContactPage.tsx`

**Interfaces:**
- Consumes: `profile` from `src/data/content.ts` (email, location, socialLinks), `contactInfo` from `src/data/data.ts` (phone)
- Produces: Complete contact page at `/contact` route

- [ ] **Step 1: Write the complete ContactPage.tsx**

```tsx
import { useState } from "react";
import { Github, Linkedin, Instagram } from "lucide-react";
import { usePageMeta } from "../lib/usePageMeta";
import { profile } from "../data/content";
import { contactInfo } from "../data/data";
import { PageReveal } from "../components/ui/PageReveal";

type FormStatus = "idle" | "loading" | "success" | "error";

const socialIcons: Record<string, React.ReactNode> = {
  GitHub: <Github size={16} strokeWidth={2} />,
  LinkedIn: <Linkedin size={16} strokeWidth={2} />,
  Instagram: <Instagram size={16} strokeWidth={2} />,
};

function validateEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export function ContactPage() {
  usePageMeta("Contact");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(): boolean {
    const e: Record<string, string> = {};
    if (!name || name.length < 2) e.name = "Name is required (min. 2 characters)";
    if (!email || !validateEmail(email)) e.email = "A valid email is required";
    if (!message || message.length < 10) e.message = "Message is required (min. 10 characters)";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    // Simulated send — wire to Resend later
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("success");
  }

  function resetForm() {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setErrors({});
    setStatus("idle");
  }

  const contactRows = [
    { index: "01", label: "EMAIL", value: profile.email, href: `mailto:${profile.email}` },
    { index: "02", label: "PHONE", value: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/\s/g, "")}` },
    { index: "03", label: "LOCATION", value: profile.location, href: null },
  ];

  const socialRows = profile.socialLinks.map((link, i) => ({
    index: String(i + 4).padStart(2, "0"),
    platform: link.platform,
    url: link.url,
    icon: socialIcons[link.platform],
  }));

  return (
    <PageReveal title="CONTACT">
      {/* Hero */}
      <section className="min-h-[clamp(16rem,40vh,24rem)] flex flex-col justify-end">
        <h1 className="font-display font-light leading-[0.9] tracking-[-0.02em] text-[clamp(2.5rem,8vw,5.5rem)] text-text transition-[font-weight] duration-[250ms] ease-[ease] hover:font-extrabold">
          GET IN TOUCH
        </h1>
        <p className="font-mono text-[0.85rem] text-text opacity-[var(--muted-opacity)] mt-2">
          Have a project, question, or just want to say hi?
        </p>
      </section>

      {/* Contact details ledger */}
      <section className="mt-[var(--space-xl)]">
        <p className="section-label">Contact</p>
        {contactRows.map((row) =>
          row.href ? (
            <a key={row.index} href={row.href} className="no-underline">
              <article className="ledger-row">
                <div className="ledger-index">{row.index}</div>
                <div>
                  <h3 className="ledger-title">{row.label}</h3>
                  <div className="ledger-meta">{row.value}</div>
                </div>
              </article>
            </a>
          ) : (
            <article key={row.index} className="ledger-row">
              <div className="ledger-index">{row.index}</div>
              <div>
                <h3 className="ledger-title">{row.label}</h3>
                <div className="ledger-meta">{row.value}</div>
              </div>
            </article>
          )
        )}
      </section>

      {/* Social links ledger */}
      <section className="mt-[var(--space-xl)]">
        <p className="section-label">Social</p>
        {socialRows.map((row) => (
          <a key={row.index} href={row.url} target="_blank" rel="noopener noreferrer" className="no-underline">
            <article className="ledger-row">
              <div className="ledger-index">{row.index}</div>
              <div>
                <h3 className="ledger-title flex items-center gap-2">
                  {row.icon}
                  {row.platform}
                </h3>
              </div>
            </article>
          </a>
        ))}
      </section>

      {/* Contact form */}
      <section className="mt-[var(--space-xl)]">
        <p className="section-label">Message</p>

        {status === "success" ? (
          <div className="py-[var(--space-lg)]">
            <p className="font-display text-[clamp(1.6rem,5vw,3.2rem)] font-light leading-[1] text-text">
              MESSAGE SENT
            </p>
            <button
              className="btn mt-[var(--space-md)]"
              onClick={resetForm}
            >
              Send another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {status === "error" && (
              <p className="field-error mb-[var(--space-md)]">
                Something went wrong. Please try again.
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[var(--space-md)]">
              <div className="field">
                <label className="field-label" htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  className="field-input"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={status === "loading"}
                  required
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>
              <div className="field">
                <label className="field-label" htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  className="field-input"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={status === "loading"}
                  required
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                className="field-input"
                type="text"
                placeholder="What's this about?"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                disabled={status === "loading"}
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                className="field-textarea resize-y min-h-[100px]"
                rows={5}
                placeholder="Tell me about your project..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={status === "loading"}
                required
              />
              {errors.message && <span className="field-error">{errors.message}</span>}
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={status === "loading"}
            >
              {status === "loading" ? "SENDING..." : "SEND MESSAGE"}
            </button>
          </form>
        )}
      </section>
    </PageReveal>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npx tsc --noEmit && npx vite build`
Expected: clean tsc, successful vite build

- [ ] **Step 3: Commit**

```bash
git add src/pages/ContactPage.tsx
git commit -m "feat(contact): rewrite with real data, ledger layout, form states, social icons"
```
