import { useState } from "react";

import { usePageMeta } from "../lib/usePageMeta";
import { profile } from "../data/content";
import { contactInfo } from "../data/data";
import { PageReveal } from "../components/ui/PageReveal";

type FormStatus = "idle" | "loading" | "success" | "error";

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const socialIcons: Record<string, React.ReactNode> = {
  GitHub: <GithubIcon />,
  LinkedIn: <LinkedinIcon />,
  Instagram: <InstagramIcon />,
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
