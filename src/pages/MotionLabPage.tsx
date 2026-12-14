import { useEffect, useRef, useState } from "react";
import { LogoLoader } from "@/components/brand/LogoLoader";
import { LogoReveal } from "@/components/brand/LogoReveal";
import { Wordmark } from "@/components/brand/Wordmark";
import { LiquidRailNav } from "@/components/nav/LiquidRailNav";
import { WeightedSpineNav } from "@/components/nav/WeightedSpineNav";
import { WeightFlowNav } from "@/components/nav/WeightFlowNav";
import { NAV_SPRINGS, type NavSpring } from "@/components/nav/navMotion";
import "./motion-lab.css";

type Variant = "nav" | "liquid" | "spine" | "reveal" | "det" | "ind";
type RevealMode = "window" | "flood";

interface InitialState {
  variant: Variant;
  revealMode: RevealMode;
  navSpring: NavSpring;
  freezeAt?: number;
  reduce: boolean;
  progress: number;
}

function readInitial(): InitialState {
  const params = new URLSearchParams(window.location.search);
  const rawVariant = params.get("motion");
  const variant: Variant =
    rawVariant === "nav" ||
    rawVariant === "liquid" ||
    rawVariant === "spine" ||
    rawVariant === "det" ||
    rawVariant === "ind"
      ? rawVariant
      : "reveal";
  const revealMode: RevealMode =
    params.get("reveal") === "flood" ? "flood" : "window";
  const rawSpring = params.get("spring");
  const navSpring: NavSpring =
    rawSpring === "tight" || rawSpring === "loose" ? rawSpring : "balanced";
  const rawT = params.get("t");
  const t = rawT != null && rawT !== "" ? Number(rawT) : undefined;
  const rawP = params.get("p");
  const p = rawP != null && rawP !== "" ? Number(rawP) : 0;
  return {
    variant,
    revealMode,
    navSpring,
    freezeAt: t != null && Number.isFinite(t) ? t : undefined,
    reduce: params.get("reduce") === "1",
    progress: Number.isFinite(p) ? Math.min(1, Math.max(0, p)) : 0,
  };
}

export function MotionLabPage() {
  const [initial] = useState(readInitial);
  const [variant, setVariant] = useState<Variant>(initial.variant);
  const [revealMode, setRevealMode] = useState<RevealMode>(initial.revealMode);
  const [navSpring, setNavSpring] = useState<NavSpring>(initial.navSpring);
  const [reduced, setReduced] = useState(initial.reduce);
  const [showWordmark, setShowWordmark] = useState(false);
  const [revealWordmark, setRevealWordmark] = useState(true);
  const [detProgress, setDetProgress] = useState(initial.progress);
  const [detKey, setDetKey] = useState(0);
  const [detDone, setDetDone] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [revealDone, setRevealDone] = useState(false);
  const timer = useRef<number | null>(null);
  const labRef = useRef<HTMLDivElement>(null);

  useEffect(
    () => () => {
      if (timer.current != null) window.clearInterval(timer.current);
    },
    []
  );

  const run = () => {
    if (timer.current != null) {
      window.clearInterval(timer.current);
      timer.current = null;
    }
    setDetDone(false);
    setDetProgress(0);
    setDetKey((key) => key + 1);
    const start = performance.now();
    timer.current = window.setInterval(() => {
      const value = Math.min(1, (performance.now() - start) / 2400);
      setDetProgress(value);
      if (value >= 1 && timer.current != null) {
        window.clearInterval(timer.current);
        timer.current = null;
      }
    }, 50);
  };

  const replay = () => {
    setRevealDone(false);
    setReplayKey((key) => key + 1);
  };

  const changeRevealMode = (next: RevealMode) => {
    if (next === revealMode) return;
    setRevealMode(next);
    setRevealDone(false);
    setReplayKey((key) => key + 1);
  };

  const isNavVariant =
    variant === "nav" || variant === "liquid" || variant === "spine";
  const stageClass =
    variant === "spine"
      ? "lab__stage lab__stage--spine"
      : isNavVariant
        ? "lab__stage lab__stage--nav"
        : "lab__stage";

  return (
    <>
      <div className="lab" ref={labRef}>
        <header className="lab__bar">
        <Wordmark />
        <div className="lab__bar-right">
          <span className="lab__tag">Motion lab</span>
          <a className="lab__back" href="./">
            Back
          </a>
        </div>
      </header>

      <main className="lab__main">
        <aside className="lab__controls">
          <div className="lab__group">
            <span className="lab__label">Variant</span>
            <div className="lab__buttons">
              <button
                type="button"
                className="lab__button"
                data-active={variant === "nav"}
                onClick={() => setVariant("nav")}
              >
                Navbar
              </button>
              <button
                type="button"
                className="lab__button"
                data-active={variant === "liquid"}
                onClick={() => setVariant("liquid")}
              >
                Liquid rail
              </button>
              <button
                type="button"
                className="lab__button"
                data-active={variant === "spine"}
                onClick={() => setVariant("spine")}
              >
                Weighted spine
              </button>
              <button
                type="button"
                className="lab__button"
                data-active={variant === "reveal"}
                onClick={() => setVariant("reveal")}
              >
                Reveal
              </button>
              <button
                type="button"
                className="lab__button"
                data-active={variant === "det"}
                onClick={() => setVariant("det")}
              >
                Determinate loader
              </button>
              <button
                type="button"
                className="lab__button"
                data-active={variant === "ind"}
                onClick={() => setVariant("ind")}
              >
                Indeterminate loader
              </button>
            </div>
          </div>

          {isNavVariant ? (
            <div className="lab__group">
              <span className="lab__label">Spring</span>
              <div className="lab__buttons">
                {NAV_SPRINGS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className="lab__button"
                    data-active={navSpring === preset}
                    onClick={() => setNavSpring(preset)}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {variant === "reveal" ? (
            <div className="lab__group">
              <span className="lab__label">Transition</span>
              <div className="lab__buttons">
                <button
                  type="button"
                  className="lab__button"
                  data-active={revealMode === "window"}
                  onClick={() => changeRevealMode("window")}
                >
                  Window
                </button>
                <button
                  type="button"
                  className="lab__button"
                  data-active={revealMode === "flood"}
                  onClick={() => changeRevealMode("flood")}
                >
                  Flood
                </button>
              </div>
            </div>
          ) : null}

          {variant === "reveal" ? (
            <label className="lab__check">
              <input
                type="checkbox"
                checked={revealWordmark}
                onChange={(event) => setRevealWordmark(event.target.checked)}
              />
              Show wordmark
            </label>
          ) : null}

          <label className="lab__check">
            <input
              type="checkbox"
              checked={reduced}
              onChange={(event) => setReduced(event.target.checked)}
            />
            Reduced motion
          </label>

          {variant === "det" ? (
            <label className="lab__check">
              <input
                type="checkbox"
                checked={showWordmark}
                onChange={(event) => {
                  setShowWordmark(event.target.checked);
                  setDetKey((key) => key + 1);
                  setDetDone(false);
                }}
              />
              Show wordmark on finish
            </label>
          ) : null}

          {variant === "det" ? (
            <button type="button" className="lab__action" onClick={run}>
              Run 0 → 100%
            </button>
          ) : null}

          {variant === "reveal" ? (
            <button type="button" className="lab__action" onClick={replay}>
              Replay
            </button>
          ) : null}

          <dl className="lab__meta">
            <div>
              <dt>Variant</dt>
              <dd>{variant}</dd>
            </div>
            <div>
              <dt>Freeze</dt>
              <dd>{initial.freezeAt != null ? `${initial.freezeAt}s` : "live"}</dd>
            </div>
            {isNavVariant ? (
              <div>
                <dt>Spring</dt>
                <dd>{navSpring}</dd>
              </div>
            ) : null}
            {variant === "reveal" ? (
              <div>
                <dt>Transition</dt>
                <dd>{revealMode}</dd>
              </div>
            ) : null}
            {variant === "reveal" ? (
              <div>
                <dt>Wordmark</dt>
                <dd>{revealWordmark ? "on" : "off"}</dd>
              </div>
            ) : null}
            <div>
              <dt>Reduced</dt>
              <dd>{reduced ? "on" : "off"}</dd>
            </div>
          </dl>
        </aside>

        <section
          className={stageClass}
          aria-label="Motion preview"
        >
          {variant === "nav" ? (
            <div className="lab__nav-preview">
              <WeightFlowNav
                spring={navSpring}
                forceReduced={reduced}
              />
              <p className="lab__note">
                Hover or focus a link. Click to set the active item.
              </p>
            </div>
          ) : null}
          {variant === "liquid" ? (
            <div className="lab__nav-preview">
              <LiquidRailNav
                spring={navSpring}
                forceReduced={reduced}
              />
              <p className="lab__note">
                Move across the rail. Hover or focus a link to guide the fluid.
              </p>
            </div>
          ) : null}
          {variant === "spine" ? (
            <div className="lab__spine-preview">
              <WeightedSpineNav
                spring={navSpring}
                forceReduced={reduced}
              />
              <div className="lab__spine-canvas" aria-hidden="true" />
              <p className="lab__note">
                Hover or focus a link. Click to set the active item.
              </p>
            </div>
          ) : null}
          {variant === "det" ? (
            <LogoLoader
              key={detKey}
              mode="determinate"
              progress={detProgress}
              showWordmark={showWordmark}
              forceReduced={reduced}
              className="logo-loader--center"
              onComplete={() => setDetDone(true)}
            />
          ) : null}
          {variant === "ind" ? (
            <LogoLoader
              mode="indeterminate"
              forceReduced={reduced}
              className="logo-loader--center"
            />
          ) : null}
          {variant === "reveal" && revealDone ? (
            <div className="lab__end">
              <Wordmark />
              <span>Reveal complete</span>
            </div>
          ) : null}
          {variant === "det" && detDone ? (
            <span className="lab__note">Loader complete</span>
          ) : null}
        </section>
      </main>
      </div>

      {variant === "reveal" && !revealDone ? (
        <LogoReveal
          key={`${replayKey}-${revealMode}-${revealWordmark ? "words" : "mark"}`}
          freezeAt={initial.freezeAt}
          forceReduced={reduced}
          mode={revealMode}
          showWordmark={revealWordmark}
          windowTarget={labRef}
          onComplete={() => setRevealDone(true)}
        />
      ) : null}
    </>
  );
}
