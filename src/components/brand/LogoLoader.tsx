import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { AnimatedWordmark } from "./AnimatedWordmark";
import { MOTION } from "@/tokens/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  bead,
  finalMark,
  finishLoader,
  initBeads,
  initStrokes,
  pulseSquare,
  SQUARE_FINAL,
  SQUARE_SEED,
} from "./logoWeight";
import "./logo-motion.css";

gsap.registerPlugin(useGSAP);

function getLockupShift(lockup: HTMLElement | undefined): number {
  if (!lockup) return 0;
  const mark = lockup.querySelector<HTMLElement>(".wordmark__mark");
  if (!mark) return 0;

  const lockupWidth = lockup.getBoundingClientRect().width;
  const markWidth = mark.getBoundingClientRect().width;
  return Math.max(0, (lockupWidth - markWidth) / 2);
}

interface LogoLoaderProps {
  mode?: "determinate" | "indeterminate";
  progress?: number;
  label?: string;
  markHeight?: string;
  showWordmark?: boolean;
  className?: string;
  onComplete?: () => void;
  forceReduced?: boolean;
}

export function LogoLoader({
  mode = "indeterminate",
  progress = 0,
  label = "Loading DNA-Studios",
  markHeight = "2.75rem",
  showWordmark = false,
  className,
  onComplete,
  forceReduced = false,
}: LogoLoaderProps) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion(forceReduced);
  const completeRef = useRef(onComplete);
  completeRef.current = onComplete;
  const doneRef = useRef(false);
  const progressTween = useRef<gsap.core.Tween | null>(null);
  const finishTween = useRef<gsap.core.Timeline | null>(null);
  const layoutGen = useRef(0);
  const setProgressRef = useRef<(value: number) => void>(() => {});
  const clamped = Math.min(
    1,
    Math.max(0, Number.isFinite(progress) ? progress : 0)
  );

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;

    const q = gsap.utils.selector(root);
    const strokes = q("[data-skeleton]") as unknown as SVGPathElement[];
    const square = q("[data-square]")[0] as unknown as
      | SVGRectElement
      | undefined;
    const ping = q("[data-ping]")[0] as unknown as
      | SVGRectElement
      | undefined;
    const divider = q("[data-divider]")[0] as unknown as
      | HTMLElement
      | undefined;
    const chars = q("[data-char]") as HTMLElement[];
    const lockup = q(".logo-loader__lockup")[0] as unknown as
      | HTMLElement
      | undefined;
    const lockupShift =
      mode === "determinate" && showWordmark ? getLockupShift(lockup) : 0;
    const complete = () => completeRef.current?.();

    if (reduced) {
      finishTween.current = gsap
        .timeline({ onComplete: complete })
        .to({}, { duration: 0.05 });
      return;
    }

    if (!strokes.length || !square) {
      finishTween.current = gsap
        .timeline({ onComplete: complete })
        .to({}, { duration: MOTION.loader.finish });
      return;
    }

    const tl = gsap.timeline({ onComplete: complete });
    finishLoader(
      tl,
      strokes,
      square,
      ping,
      divider,
      chars,
      showWordmark,
      lockup,
      lockupShift
    );
    finishTween.current = tl;
  }, [mode, reduced, showWordmark]);

  useGSAP(
    () => {
      progressTween.current?.kill();
      finishTween.current?.kill();

      const q = gsap.utils.selector(root);
      const strokes = q("[data-skeleton]") as unknown as SVGPathElement[];
      const beads = q("[data-bead]") as unknown as SVGPathElement[];
      const square = q("[data-square]")[0] as unknown as
        | SVGRectElement
        | undefined;
      const ping = q("[data-ping]")[0] as unknown as
        | SVGRectElement
        | undefined;
      const divider = q("[data-divider]")[0] as unknown as
        | HTMLElement
        | undefined;
      const chars = q("[data-char]") as HTMLElement[];
      const charLayers = q(
        "[data-char-light], [data-char-inner]"
      ) as HTMLElement[];
      const bar = q("[data-bar]")[0] as unknown as HTMLElement | undefined;
      const percent = q("[data-percent]")[0] as unknown as
        | HTMLElement
        | undefined;
      const meter = q("[data-meter]")[0] as unknown as HTMLElement | undefined;
      const lockup = q(".logo-loader__lockup")[0] as unknown as
        | HTMLElement
        | undefined;

      if (!strokes.length || !square) return;

      const generation = ++layoutGen.current;
      if (lockup) gsap.set(lockup, { x: 0 });

      const lengths = strokes.map((stroke) => stroke.getTotalLength());

      if (reduced) {
        finalMark(strokes, square, ping, divider, chars, showWordmark);

        if (mode === "determinate") {
          const updateMeter = (value: number) => {
            const pct = Math.round(value * 100);
            if (bar) bar.style.width = `${pct}%`;
            if (percent) {
              percent.textContent = `${pct}%`;
              percent.style.fontWeight = String(Math.round(300 + 500 * value));
            }
            meter?.setAttribute("aria-valuenow", String(pct));
          };
          setProgressRef.current = (value) => {
            updateMeter(value);
            if (value >= 1) finish();
          };
        }
        return;
      }

      if (mode === "determinate") {
        if (divider) {
          gsap.set(divider, { scaleY: 0, transformOrigin: "center" });
        }
        if (charLayers.length) {
          gsap.set(charLayers, { opacity: 0 });
        }
        if (lockup && showWordmark) {
          const applyShift = () => {
            if (
              generation !== layoutGen.current ||
              doneRef.current ||
              !lockup.isConnected
            ) {
              return;
            }
            gsap.set(lockup, { x: getLockupShift(lockup) });
          };
          applyShift();
          document.fonts?.ready.then(applyShift);
        }
        gsap.set(square, { attr: SQUARE_SEED, opacity: 0 });
        if (ping) gsap.set(ping, { opacity: 0 });
        initStrokes(strokes, lengths, true);

        const tl = gsap.timeline({ paused: true });
        tl.fromTo(
          strokes,
          { attr: { "stroke-width": MOTION.weight.hairline } },
          {
            attr: { "stroke-width": MOTION.weight.determinate },
            duration: MOTION.loader.weight,
            ease: "none",
          },
          0
        );

        const updateMeter = (value: number) => {
          const pct = Math.round(value * 100);
          if (bar) bar.style.width = `${pct}%`;
          if (percent) {
            percent.textContent = `${pct}%`;
            percent.style.fontWeight = String(Math.round(300 + 500 * value));
          }
          meter?.setAttribute("aria-valuenow", String(pct));
          tl.progress(value);
        };

        setProgressRef.current = (value) => {
          progressTween.current?.kill();
          const target = { p: tl.progress() };
          progressTween.current = gsap.to(target, {
            p: value,
            duration: 0.35,
            ease: "power2.out",
            overwrite: true,
            onUpdate: () => updateMeter(target.p),
            onComplete: () => {
              if (value >= 1) finish();
            },
          });
        };
        return;
      }

      initStrokes(strokes, lengths, true);
      if (beads.length) initBeads(beads, lengths);
      gsap.set(square, { attr: SQUARE_FINAL, opacity: 1 });
      if (ping) gsap.set(ping, { opacity: 0 });

      const tl = gsap.timeline({ repeat: -1 });
      bead(tl, beads[1], lengths[1] ?? 0, 0, 0.5);
      pulseSquare(tl, square, 0.5, false);
      bead(tl, beads[2], lengths[2] ?? 0, 0.3, 0.45);
      pulseSquare(tl, square, 0.75, false);
      bead(tl, beads[0], lengths[0] ?? 0, 0.55, 0.4);
      pulseSquare(tl, square, 0.95, true);
      tl.to({}, { duration: MOTION.loader.beadHold }, 1.35);
    },
    {
      scope: root,
      dependencies: [mode, reduced, showWordmark],
      revertOnUpdate: true,
    }
  );

  useEffect(() => {
    if (mode !== "determinate") return;
    setProgressRef.current(clamped);
  }, [clamped, mode]);

  useEffect(
    () => () => {
      progressTween.current?.kill();
      finishTween.current?.kill();
    },
    []
  );

  const classes = [
    "logo-loader",
    mode === "determinate"
      ? "logo-loader--determinate"
      : "logo-loader--indeterminate",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} ref={root}>
      <AnimatedWordmark
        className="logo-loader__lockup"
        markHeight={markHeight}
        beads={mode === "indeterminate"}
        markOnly={mode === "indeterminate" || !showWordmark}
      />
      {mode === "determinate" ? (
        <div className="logo-loader__meter">
          <div className="logo-loader__meta">
            <span>{label}</span>
            <span data-percent>0%</span>
          </div>
          <div
            className="logo-loader__track"
            data-meter
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(clamped * 100)}
            aria-label={label}
          >
            <div className="logo-loader__bar" data-bar />
          </div>
        </div>
      ) : (
        <span className="dna-sr-only" role="status">
          {label}
        </span>
      )}
    </div>
  );
}
