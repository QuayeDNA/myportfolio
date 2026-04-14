import { SectionHeader } from "../components/layout/SectionHeader";
import { useReveal } from "../hooks/useReveal";

const introFacts = [
  ["Based in", "Accra, Ghana"],
  ["Availability", "Open to opportunities"],
  ["Experience", "5+ years"],
  ["Disciplines", "Development . Design"],
] as const;

export function ProfilePage() {
  const heroReveal = useReveal<HTMLElement>();
  const introReveal = useReveal<HTMLElement>();

  return (
    <div className="w-full bg-paper">
      <section
        ref={heroReveal.ref}
        className={`reveal ${heroReveal.isVisible ? "visible" : ""}`}
      >
        <div className="grid border-b-2 border-ink lg:grid-cols-2">
          <div className="flex min-h-[360px] flex-col justify-between border-b-2 border-ink p-8 lg:border-b-0 lg:border-r-2 lg:p-9">
            <div>
              <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-faint">
                Portfolio - Issue 2026
                <span className="h-px flex-1 bg-ink/30" aria-hidden="true" />
              </p>
              <h1 className="mb-6 font-display text-[clamp(36px,5vw,60px)] font-black leading-[1.08] tracking-tight text-ink">
                Building things
                <br />
                people actually <em className="text-accent italic">use.</em>
              </h1>
              <p className="max-w-[420px] font-body text-base leading-base text-ink-muted">
                I am a full-stack developer and designer who works end-to-end, from interface
                pixels to backend infrastructure. I build digital products that are fast,
                functional, and considered.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="/projects"
                className="border-2 border-ink bg-ink px-6 py-3 font-mono text-[11px] uppercase tracking-widest text-paper transition-colors duration-150 hover:border-accent hover:bg-accent"
              >
                View Work →
              </a>
              <a
                href="/contact"
                className="border-2 border-ink bg-transparent px-6 py-3 font-mono text-[11px] uppercase tracking-widest text-ink transition-colors duration-150 hover:bg-paper-dark"
              >
                Let&apos;s Talk →
              </a>
            </div>
          </div>

          <div className="grid grid-rows-[1fr_auto]">
            <div className="relative min-h-[260px] overflow-hidden bg-ink p-8 lg:p-9">
              <div
                className="pointer-events-none absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-[0.06]"
                aria-hidden="true"
              >
                {Array.from({ length: 36 }).map((_, index) => (
                  <span key={index} className="border-b border-r border-paper" />
                ))}
              </div>

              <div className="relative flex h-full flex-col justify-end">
                <span className="mb-4 inline-flex w-fit items-center gap-2 border border-available/40 bg-available/10 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em] text-available">
                  <span className="h-1.5 w-1.5 bg-available animate-pulse-availability" />
                  Open to new projects
                </span>
                <h2 className="mb-2 font-display text-[38px] font-black leading-[1.2] !text-paper">
                  Full-Stack
                  <br />
                  Dev & Design
                </h2>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.1em] text-paper/50">
                  End-to-end . Accra to global
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 border-t-2 border-ink">
              {[
                ["12+", "Projects shipped"],
                ["5yr", "Experience"],
                ["2", "Disciplines"],
              ].map(([value, label], index) => (
                <div
                  key={label}
                  className={`p-5 ${index < 2 ? "border-r border-ink" : ""}`}
                >
                  <p className="mb-1 font-display text-[28px] font-black leading-none text-ink">{value}</p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink-faint">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SectionHeader number="§ 01" title="Intro" right="ABOUT ME" />
      <section
        ref={introReveal.ref}
        className={`reveal ${introReveal.isVisible ? "visible" : ""}`}
      >
        <div className="grid border-b-2 border-ink lg:grid-cols-2">
          <article className="border-b-2 border-ink p-8 lg:border-b-0 lg:border-r-2 lg:border-ink lg:p-9">
            <blockquote className="mb-6 border-l-4 border-accent pl-5 font-display text-xl font-bold leading-[1.3] text-ink">
              "I care about the whole product, not just how it looks or how it is built, but how
              it works for people."
            </blockquote>
            <div className="space-y-4 font-body text-base leading-base text-ink-muted">
              <p>
                I am David Quaye, a full-stack developer and designer based in Accra, Ghana. I
                work across the product stack, designing interfaces in Figma and shipping them in
                React with robust backend services.
              </p>
              <p>
                This blend of design and engineering lets me move between visual craft and
                technical delivery without handoff gaps.
              </p>
            </div>
          </article>

          <article className="p-8 lg:p-9">
            <dl className="space-y-0">
              {introFacts.map(([label, value], index) => (
                <div
                  key={label}
                  className={`flex items-baseline gap-3 py-3.5 ${
                    index < introFacts.length - 1 ? "border-b border-ink" : ""
                  }`}
                >
                  <dt className="w-[110px] shrink-0 font-mono text-xs uppercase tracking-[0.1em] text-ink-faint">
                    {label}
                  </dt>
                  <dd
                    className={`text-sm text-ink ${
                      label === "Availability" ? "font-medium text-available" : ""
                    }`}
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </section>
    </div>
  );
}
