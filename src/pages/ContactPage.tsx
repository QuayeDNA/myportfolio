import { ReactNode } from "react";
import { Mail, Phone, Linkedin, Github } from "lucide-react";
import { SectionHeader } from "../components/layout/SectionHeader";
import { useReveal } from "../hooks/useReveal";
import { usePageMeta } from "../hooks/usePageMeta";
import { contact } from "../data/portfolioData";

function ContactRow({
  href,
  label,
  value,
  icon,
}: {
  href: string;
  label: string;
  value: string;
  icon: "email" | "phone" | "linkedin" | "github";
}) {
  const icons: Record<string, ReactNode> = {
    email: <Mail className="h-4 w-4" />,
    phone: <Phone className="h-4 w-4" />,
    linkedin: <Linkedin className="h-4 w-4" />,
    github: <Github className="h-4 w-4" />,
  };

  return (
    <a
      href={href}
      target={href.startsWith("mailto:") || href.startsWith("tel:") ? undefined : "_blank"}
      rel={href.startsWith("mailto:") || href.startsWith("tel:") ? undefined : "noreferrer"}
      className="group flex items-center gap-4 border-b border-paper-dark py-4 text-ink transition-colors duration-150 hover:bg-accent hover:text-paper px-4"
    >
      <span className="inline-flex h-11 w-11 items-center justify-center border border-ink bg-paper text-ink transition-colors duration-150 group-hover:border-accent group-hover:bg-accent group-hover:text-paper">
        {icons[icon]}
      </span>
      <span className="flex-1">
        <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faint group-hover:text-paper">
          {label}
        </span>
        <span className="block font-body text-base leading-tight text-ink group-hover:text-paper">
          {value}
        </span>
      </span>
      <span className="font-display text-xl tracking-[-0.04em] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-paper">
        →
      </span>
    </a>
  );
}

export function ContactPage() {
  usePageMeta({ title: "Get In Touch", description: `Contact David Quaye at ${contact.email}` });
  const reveal = useReveal<HTMLElement>();

  return (
    <div className="w-full bg-paper">
      <SectionHeader number="§ 04" title="Get In Touch" right="CONTACT" />

      <section
        ref={reveal.ref}
        className={`reveal ${reveal.isVisible ? "visible" : ""}`}
      >
        {/* Contact info — full width */}
        <div className="border-b-2 border-ink py-12 lg:py-16">
          <div className="page px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-faint mb-5">
                Let&rsquo;s build
              </p>
              <h1 className="font-display text-[clamp(38px,5vw,64px)] font-black leading-[0.95] text-ink mb-5">
                Let&rsquo;s make your next project feel polished, real,
                <br /> and built with care.
              </h1>
              <p className="max-w-[44rem] font-body text-base leading-relaxed text-ink-muted mb-8">
                I design and build digital products, web apps, and interactive experiences with a focus on clarity, performance, and end-to-end craft. If you have a brief, an idea, or a product challenge, let&rsquo;s talk.
              </p>
            </div>

            <div className="space-y-2 border-t border-ink pt-6 max-w-xl lg:max-w-lg">
              <ContactRow
                label="Email"
                value={contact.email}
                href={`mailto:${contact.email}`}
                icon="email"
              />
              <ContactRow
                label="LinkedIn"
                value={contact.linkedinHandle}
                href={contact.linkedin}
                icon="linkedin"
              />
              <ContactRow
                label="GitHub"
                value={contact.githubHandle}
                href={contact.github}
                icon="github"
              />
              <ContactRow
                label="Phone"
                value={contact.phone}
                href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                icon="phone"
              />
            </div>
          </div>
        </div>

        {/* Dark CTA spread — full width */}
        <aside className="border-b-2 border-ink bg-ink text-paper">
          <div className="page px-6 lg:px-8">
            <div className="py-12 lg:py-16 lg:flex lg:items-center lg:justify-between lg:gap-16">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-paper/75 mb-4">
                  // Ready to work?
                </p>
                <h2 className="font-display text-[clamp(32px,4vw,46px)] font-black leading-[1.05] text-paper">
                  Launch something with clarity,
                  <br /> confidence, and craft.
                </h2>
                <p className="mt-6 max-w-[32rem] font-body text-base leading-relaxed text-paper/80">
                  Reach out for product work, frontend or backend builds, game experiences, or design systems. I&rsquo;m available for freelance and full-time opportunities.
                </p>
              </div>
              <a
                href={`mailto:${contact.email}`}
                className="btn-inverted mt-8 lg:mt-0 inline-flex shrink-0 items-center gap-4 px-8 py-4 text-xs"
              >
                <span>Send a message</span>
                <span className="text-lg">→</span>
              </a>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
