import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePageMeta } from "../lib/usePageMeta";
import { profile, contactInfo } from "../data";
import { PageReveal } from "../components/ui/PageReveal";
import { contactSchema, type ContactFormData } from "../lib/validateContact";

export function ContactPage() {
  usePageMeta("Contact");
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "", subject: "" },
  });

  async function onSubmit(data: ContactFormData) {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        const msg = body?.error ? JSON.stringify(body.error) : "Something went wrong. Please try again.";
        throw new Error(msg);
      }
      setSuccess(true);
      reset();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Failed to send message.");
    }
  }

  function handleReset() {
    setSuccess(false);
    setServerError(null);
    reset();
  }

  return (
    <PageReveal title="CONTACT">
      {/* 1 — Intro line */}
      <section>
        <p className="section-label">Contact</p>
        <p className="font-display text-[clamp(1.4rem,4vw,2.4rem)] font-light leading-[1.1] tracking-[-0.02em] max-w-[28ch] text-text">
          Have something to build? Let&apos;s talk — I reply within 24 hours.
        </p>
        <div className="mt-[var(--space-md)] h-px bg-[var(--text)] opacity-10" aria-hidden="true" />
      </section>

      {/* 2 — Contact form */}
      <section className="mt-[var(--space-xl)]">
        <p className="section-label">Message</p>

        {success ? (
          <div className="alert" role="status">
            <span className="alert-label">Sent</span>
            <span className="alert-message">Thanks — your message is on its way. I&apos;ll reply within 24 hours.</span>
          </div>
        ) : null}
        {success ? (
          <button type="button" className="btn mt-[var(--space-md)]" onClick={handleReset}>
            Send another
          </button>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {serverError && (
              <div className="alert mb-[var(--space-md)]" role="alert">
                <span className="alert-label">Error</span>
                <span className="alert-message">{serverError}</span>
              </div>
            )}

            {/* honeypot — hidden from users */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
              placeholder="Subject"
              {...register("subject")}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[var(--space-md)]">
              <div className="field">
                <label className="field-label" htmlFor="contact-name">
                  Name
                </label>
                <input
                  id="contact-name"
                  className="field-input"
                  type="text"
                  placeholder="Your name"
                  autoComplete="name"
                  disabled={isSubmitting}
                  {...register("name")}
                />
                {errors.name && <span className="field-error">{errors.name.message}</span>}
              </div>
              <div className="field">
                <label className="field-label" htmlFor="contact-email">
                  Email
                </label>
                <input
                  id="contact-email"
                  className="field-input"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  disabled={isSubmitting}
                  {...register("email")}
                />
                {errors.email && <span className="field-error">{errors.email.message}</span>}
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="contact-message">
                Message
              </label>
              <textarea
                id="contact-message"
                className="field-textarea resize-y min-h-[140px]"
                rows={5}
                placeholder="Tell me about your project..."
                disabled={isSubmitting}
                {...register("message")}
              />
              {errors.message && <span className="field-error">{errors.message.message}</span>}
            </div>

            {isSubmitting && (
              <p className="loading mb-[var(--space-sm)]" aria-live="polite">
                Sending…
              </p>
            )}

            <button type="submit" className="btn-primary" disabled={isSubmitting}>
              {isSubmitting ? "Sending…" : "Send message"}
            </button>
          </form>
        )}
      </section>

      {/* 3 — Direct info */}
      <section className="mt-[var(--space-xl)]">
        <p className="section-label">Direct info</p>
        <div className="border-t border-[var(--text)]">
          <a href={`mailto:${contactInfo.email}`} className="ledger-row no-underline">
            <div className="ledger-index">01</div>
            <div>
              <h3 className="ledger-title">Email</h3>
              <div className="ledger-meta font-mono">{contactInfo.email}</div>
            </div>
          </a>
          {contactInfo.phone && (
            <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`} className="ledger-row no-underline">
              <div className="ledger-index">02</div>
              <div>
                <h3 className="ledger-title">Phone</h3>
                <div className="ledger-meta font-mono">{contactInfo.phone}</div>
              </div>
            </a>
          )}
        </div>
      </section>

      {/* 4 — Social links */}
      <section className="mt-[var(--space-xl)]">
        <p className="section-label">Social links</p>
        <div className="border-t border-[var(--text)]">
          {profile.socialLinks.map((link, i) => (
            <a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ledger-row no-underline hover:text-[var(--accent)] transition-colors duration-[200ms]"
            >
              <div className="ledger-index">{String(i + 1).padStart(2, "0")}</div>
              <div>
                <h3 className="ledger-title">{link.platform}</h3>
                <div className="ledger-meta font-mono">{link.url.replace(/^https?:\/\//, "")}</div>
              </div>
            </a>
          ))}
        </div>
      </section>
    </PageReveal>
  );
}
