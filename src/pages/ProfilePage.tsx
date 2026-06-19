/**
 * ProfilePage.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Features:
 *  1. Animated word carousel on the hero headline (vertical flip)
 *  2. Interactive grid on the dark hero panel:
 *     - Idle: a glowing orb drifts slowly along grid paths
 *     - Hover: a radial glow follows the mouse through the grid
 *     - Mouse leave: smoothly resets to idle drift
 *     - Custom crosshair cursor within the grid
 *  3. Updated copy for Full-Stack Web Dev + Game Dev + Designer identity
 *  4. All content sourced from portfolioData.ts
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { SectionHeader } from "../components/layout/SectionHeader";
import { useReveal } from "../hooks/useReveal";
import { InteractiveGrid } from "../components/InteractiveGrid";
import { WordCarousel } from "../components/WordCarousel";
import { bio, hero } from "../data/portfolioData";


export function ProfilePage() {
    const heroReveal = useReveal<HTMLElement>();
    const introReveal = useReveal<HTMLElement>();

    return (
        <div className="w-full bg-paper">

            {/* ── HERO ─────────────────────────────────────────────────────────── */}
            <section
                ref={heroReveal.ref}
                className={`reveal ${heroReveal.isVisible ? "visible" : ""}`}
            >
                <div className="grid border-b-2 border-ink lg:grid-cols-2">

                    {/* Left: headline + bio + CTAs */}
                    <div className="flex min-h-[450px] flex-col justify-between border-b-2 border-ink p-8 lg:border-b-0 lg:border-r-2 lg:p-9">
                        <div>
                            <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-faint">
                                {hero.eyebrow}
                                <span className="h-px flex-1 bg-ink/30" aria-hidden="true" />
                            </p>

                            <h1 className="font-display text-[clamp(36px,5vw,60px)] font-black leading-[1.12] tracking-tight text-ink">
                                {hero.headlinePre}{" "}
                                <WordCarousel words={hero.headlineWords} />
                            </h1>

                            <p className="max-w-[450px] font-body text-base leading-relaxed text-ink-muted">
                                {hero.bio}
                            </p>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <a
                                href={hero.ctaPrimary.href}
                                className="border-2 border-ink bg-ink px-6 py-3 font-mono text-[11px] uppercase tracking-widest text-paper transition-colors duration-150 hover:border-accent hover:bg-accent"
                            >
                                {hero.ctaPrimary.label}
                            </a>
                            <a
                                href={hero.ctaSecondary.href}
                                className="border-2 border-ink bg-transparent px-6 py-3 font-mono text-[11px] uppercase tracking-widest text-ink transition-colors duration-150 hover:bg-paper-dark"
                            >
                                {hero.ctaSecondary.label}
                            </a>
                        </div>
                    </div>

                    {/* Right: interactive grid panel + stats */}
                    <div className="grid grid-rows-[1fr_auto]">
                        <InteractiveGrid />

                        {/* Stats bar */}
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
                <div className="grid border-b-2 border-ink lg:grid-cols-2">

                    {/* Left: pull quote + bio paragraphs */}
                    <article className="border-b-2 border-ink p-8 lg:border-b-0 lg:border-r-2 lg:p-9">
                        <blockquote className="mb-6 border-l-4 border-accent pl-5 font-display text-xl font-bold leading-[1.4] text-ink">
                            &ldquo;{bio.pullQuote}&rdquo;
                        </blockquote>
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