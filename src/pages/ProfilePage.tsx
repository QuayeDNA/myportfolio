import { SectionHeader } from "../components/layout/SectionHeader";
import { useReveal } from "../hooks/useReveal";
import { usePageMeta } from "../hooks/usePageMeta";
import { InteractiveGrid } from "../components/InteractiveGrid";
import { WordCarousel } from "../components/WordCarousel";
import { bio, hero } from "../data/portfolioData";

export function ProfilePage() {
    usePageMeta({ title: "David Quaye", description: hero.bio });
    const heroReveal = useReveal<HTMLElement>();
    const introReveal = useReveal<HTMLElement>();

    return (
        <div className="w-full bg-paper">

            {/* ── HERO ─────────────────────────────────────────────────────────── */}
            <section
                ref={heroReveal.ref}
                className={`reveal ${heroReveal.isVisible ? "visible" : ""}`}
            >
                <div className="grid lg:grid-cols-12">

                    {/* Left: headline + bio + CTAs (7 cols) */}
                    <div className="flex min-h-[450px] flex-col justify-between border-b-2 border-ink p-8 lg:border-b-0 lg:border-r-2 lg:col-span-7 lg:p-9">
                        <div>
                            <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-faint">
                                {hero.eyebrow}
                                <span className="h-px flex-1 bg-ink/30" aria-hidden="true" />
                            </p>

                            <h1 className="font-display text-hero font-black leading-hero tracking-tight text-ink">
                                <span className="hero-text-reveal">{hero.headlinePre}</span>{" "}
                                <WordCarousel words={hero.headlineWords} />
                            </h1>

                            <p className="max-w-[460px] font-body text-base leading-relaxed text-ink-muted mt-6 hero-text-reveal">
                                {hero.bio}
                            </p>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-3 reveal-stagger">
                            <a
                                href={hero.ctaPrimary.href}
                                className="btn-primary px-6 py-3 text-[11px]"
                            >
                                {hero.ctaPrimary.label}
                            </a>
                            <a
                                href={hero.ctaSecondary.href}
                                className="btn-secondary px-6 py-3 text-[11px]"
                            >
                                {hero.ctaSecondary.label}
                            </a>
                        </div>
                    </div>

                    {/* Right: interactive grid (5 cols) */}
                    <div className="border-b-2 border-ink lg:border-b-0 lg:col-span-5">
                        <InteractiveGrid />
                    </div>

                    {/* Stats strip — full width bottom */}
                    <div className="lg:col-span-12">
                        <div className="grid grid-cols-2 border-t-2 border-ink sm:grid-cols-3">
                            {hero.stats.map(({ value, label }, index) => (
                                <div
                                    key={label}
                                    className={`p-5 ${index < hero.stats.length - 1 ? "border-r border-ink" : ""}`}
                                >
                                    <p className="mb-2 font-display text-[28px] font-black leading-none text-ink">
                                        {value}
                                    </p>
                                    <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink-faint">
                                        {label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── INTRO / ABOUT ─────────────────────────────────────────────────── */}
            <SectionHeader number="§ 01" title="Intro" right="ABOUT ME" />

            <section
                ref={introReveal.ref}
                className={`reveal ${introReveal.isVisible ? "visible" : ""}`}
            >
                {/* Pull quote — full width, giant editorial type */}
                <blockquote className="border-b-2 border-ink p-8 lg:p-9">
                    <p className="font-display text-[clamp(28px,4vw,52px)] font-black leading-[1.05] text-ink">
                        &ldquo;{bio.pullQuote}&rdquo;
                    </p>
                </blockquote>

                <div className="grid border-b-2 border-ink lg:grid-cols-2">

                    {/* Left: bio paragraphs */}
                    <article className="border-b-2 border-ink p-8 lg:border-b-0 lg:border-r-2 lg:p-9">
                        <div className="space-y-4 font-body text-base leading-relaxed text-ink-muted">
                            {bio.paragraphs.map((p, i) => (
                                <p key={i} className={i === 0 ? "dropcap" : ""}>
                                    {p}
                                </p>
                            ))}
                        </div>
                    </article>

                    {/* Right: fact list */}
                    <article className="p-8 lg:p-9">
                        <dl className="space-y-0">
                            {bio.facts.map((fact, index) => {
                                const { label, value, highlight } = fact as {
                                    label: string;
                                    value: string;
                                    highlight?: boolean;
                                };

                                return (
                                    <div
                                        key={label}
                                        className={`flex items-baseline gap-3 py-3.5 ${index < bio.facts.length - 1 ? "border-b border-ink" : ""
                                            }`}
                                    >
                                        <dt className="w-[120px] shrink-0 font-mono text-xs uppercase tracking-[0.1em] text-ink-faint">
                                            {label}
                                        </dt>
                                        <dd
                                            className={`text-sm text-ink ${highlight ? "font-medium text-available" : ""
                                                }`}
                                        >
                                            {value}
                                        </dd>
                                    </div>
                                );
                            })}
                        </dl>
                    </article>

                </div>
            </section>

        </div>
    );
}
