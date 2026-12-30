import { useCallback, useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { AnimatedWordmark } from "./AnimatedWordmark";
import { MOTION } from "@/tokens/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  finalMark,
  initStrokes,
  SQUARE_FINAL,
  SQUARE_PING,
  SQUARE_SEED,
  swell,
} from "./logoWeight";
import "./logo-motion.css";

gsap.registerPlugin(useGSAP);

interface LogoRevealProps {
  onComplete?: () => void;
  freezeAt?: number;
  forceReduced?: boolean;
  mode?: "window" | "flood";
  showWordmark?: boolean;
  windowTarget?: RefObject<HTMLElement | null>;
}

export function LogoReveal({
  onComplete,
  freezeAt,
  forceReduced = false,
  mode = "window",
  showWordmark = true,
  windowTarget,
}: LogoRevealProps) {
  const root = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const completeRef = useRef(onComplete);
  completeRef.current = onComplete;
  const doneRef = useRef(false);
  const reduced = useReducedMotion(forceReduced);
  const frozen = freezeAt != null && Number.isFinite(freezeAt);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    completeRef.current?.();
  }, []);

  const skip = useCallback(() => {
    if (frozen) return;
    const tl = timeline.current;
    if (tl) tl.progress(1);
    else finish();
  }, [finish, frozen]);

  useEffect(() => {
    if (frozen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        skip();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [skip, frozen]);

  const resetWindowTarget = useCallback((el: HTMLElement | null) => {
    if (!el) return;
  el.classList.remove("logo-reveal-window");
  el.style.removeProperty("clip-path");
  el.style.removeProperty("visibility");
  el.style.removeProperty("position");
  el.style.removeProperty("z-index");
  el.style.removeProperty("background");
  el.style.removeProperty("pointer-events");
  el.style.removeProperty("will-change");
}, []);

  useEffect(() => {
    const target = windowTarget?.current ?? null;
    return () => resetWindowTarget(target);
  }, [resetWindowTarget, windowTarget]);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const rootEl = root.current;
      const target = windowTarget?.current ?? null;
      const windowMode = mode === "window" && !!target;
      if (target) resetWindowTarget(target);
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
      const charLayers = q(
        "[data-char-light], [data-char-inner]"
      ) as HTMLElement[];
      const flood = q("[data-flood]")[0] as unknown as HTMLElement | undefined;
      const markSvg = q("[data-mark-svg]")[0] as unknown as
        | SVGSVGElement
        | undefined;
      const skipButton = q("[data-skip]")[0] as unknown as
        | HTMLButtonElement
        | undefined;
      const hasWordmark = showWordmark;
      const markOnlyOffset = hasWordmark
        ? 0
        : MOTION.reveal.squareAt -
          (MOTION.reveal.scaleAt + MOTION.reveal.scale);
      const squareAt = MOTION.reveal.squareAt - markOnlyOffset;
      const pingAt = MOTION.reveal.pingAt - markOnlyOffset;
      const floodAt = MOTION.reveal.floodAt - markOnlyOffset;
      const windowAt = MOTION.reveal.windowAt - markOnlyOffset;
      const leaveAt = MOTION.reveal.leaveAt - markOnlyOffset;
      const total = MOTION.reveal.total - markOnlyOffset;

      if (
        !rootEl ||
        strokes.length === 0 ||
        !square ||
        !ping ||
        !flood ||
        !markSvg
      ) {
        return;
      }

      const lengths = strokes.map((stroke) => stroke.getTotalLength());

      if (reduced) {
        finalMark(strokes, square, ping, divider, chars, hasWordmark);
        gsap.set(flood, { opacity: 0 });
        if (skipButton) gsap.set(skipButton, { opacity: 0.45 });
        rootEl.dataset.ready = "true";
        timeline.current = gsap
          .timeline({ delay: 0.2, onComplete: finish })
          .to(rootEl, { opacity: 0, duration: 0.25, ease: "power1.out" }, 0.6);
        return;
      }

      const squareRect = square.getBoundingClientRect();
      const squareWidth = Math.max(squareRect.width, 1);
      const squareHeight = Math.max(squareRect.height, 1);
      const centerX = squareRect.left + squareWidth / 2;
      const centerY = squareRect.top + squareHeight / 2;
      const radius = squareWidth * (SQUARE_FINAL.rx / SQUARE_FINAL.width);
      const coverScale =
        Math.max(
          (2 * centerX) / squareWidth,
          (2 * (window.innerWidth - centerX)) / squareWidth,
          (2 * centerY) / squareHeight,
          (2 * (window.innerHeight - centerY)) / squareHeight
        ) * 1.04;

      gsap.set(flood, {
        left: squareRect.left,
        top: squareRect.top,
        width: squareWidth,
        height: squareHeight,
        borderRadius: radius,
        opacity: 0,
        transformOrigin: "center center",
        scale: 1,
      });

      let windowClip: {
        top: number;
        right: number;
        bottom: number;
        left: number;
        radius: number;
      } | null = null;

if (windowMode && target) {
  target.classList.add("logo-reveal-window");
  target.style.position = "relative";
  target.style.zIndex = "1001";
  target.style.background = "var(--paper)";
  target.style.pointerEvents = "none";
  target.style.willChange = "clip-path, visibility";
  target.style.visibility = "hidden";
        const targetRect = target.getBoundingClientRect();
        windowClip = {
          top: Math.max(0, squareRect.top - targetRect.top),
          right: Math.max(0, targetRect.right - squareRect.right),
          bottom: Math.max(0, targetRect.bottom - squareRect.bottom),
          left: Math.max(0, squareRect.left - targetRect.left),
          radius,
        };
        target.style.clipPath = `inset(${windowClip.top}px ${windowClip.right}px ${windowClip.bottom}px ${windowClip.left}px round ${windowClip.radius}px)`;
      }

      initStrokes(strokes, lengths, false);
      gsap.set(square, { attr: SQUARE_SEED, opacity: 0 });
      gsap.set(ping, { opacity: 0 });
      if (hasWordmark) {
        gsap.set(charLayers, { opacity: 0 });
        if (divider) {
          gsap.set(divider, { scaleY: 0, transformOrigin: "center" });
        }
      }

      const tl = gsap.timeline({ paused: frozen, onComplete: finish });

      strokes.forEach((stroke, index) => {
        tl.to(
          stroke,
          {
            attr: { "stroke-dashoffset": 0 },
            duration: MOTION.reveal.draw,
            ease: "power2.out",
          },
          MOTION.reveal.drawAt[index] ?? 0
        );
      });

      strokes.forEach((stroke, index) => {
        tl.to(
          stroke,
          {
            attr: { "stroke-width": MOTION.weight.final },
            duration: MOTION.reveal.thicken,
            ease: "power3.inOut",
          },
          MOTION.reveal.thickenAt[index] ?? 0
        );
      });

      tl.fromTo(
        markSvg,
        { scale: 0.94 },
        {
          scale: 1,
          duration: MOTION.reveal.scale,
          ease: "back.out(1.7)",
        },
        MOTION.reveal.scaleAt
      );

      if (hasWordmark) {
        swell(tl, divider, chars, MOTION.reveal.swellAt);
      }

      tl.set(square, { attr: SQUARE_SEED, opacity: 1 }, squareAt);
      tl.to(
        square,
        {
          attr: SQUARE_FINAL,
          duration: MOTION.reveal.squareGrow,
          ease: "back.out(2.6)",
        },
        squareAt
      );
      tl.fromTo(
        ping,
        { attr: SQUARE_FINAL, opacity: 0.9 },
        {
          attr: SQUARE_PING,
          opacity: 0,
          duration: MOTION.reveal.ping,
          ease: "power2.out",
          immediateRender: false,
        },
        pingAt
      );

      tl.set(flood, { opacity: 1 }, floodAt);
      tl.set(square, { opacity: 0 }, floodAt);
      tl.to(
        flood,
        {
          scale: coverScale,
          duration: MOTION.reveal.flood,
          ease: "power3.inOut",
        },
        floodAt
      );

      if (windowMode && target && windowClip) {
        const fromClip = `inset(${windowClip.top}px ${windowClip.right}px ${windowClip.bottom}px ${windowClip.left}px round ${windowClip.radius}px)`;
        tl.set(target, { visibility: "visible" }, windowAt);
        tl.fromTo(
          target,
          { clipPath: fromClip },
          {
            clipPath: "inset(0px 0px 0px 0px round 0px)",
            duration: MOTION.reveal.window,
            ease: "power3.inOut",
          },
          windowAt
        );
        tl.to(
          {},
          {
            duration: Math.max(
              0,
              total - (windowAt + MOTION.reveal.window)
            ),
          }
        );
      } else {
        tl.to(
          rootEl,
          {
            opacity: 0,
            duration: MOTION.reveal.leave,
            ease: "power1.out",
          },
          leaveAt
        );
        tl.to({}, { duration: MOTION.reveal.tail });
      }

      if (skipButton) {
        tl.to(skipButton, { opacity: 0.45, duration: 0.2 }, 0.8);
      }

      timeline.current = tl;
      if (frozen) tl.pause(freezeAt);
      else tl.play(0);
      rootEl.dataset.ready = "true";
    },
    {
      scope: root,
      dependencies: [
        reduced,
        frozen,
        freezeAt,
        mode,
        showWordmark,
        windowTarget,
      ],
      revertOnUpdate: true,
    }
  );

  return (
    <div
      className="logo-reveal"
      ref={root}
      onPointerDown={skip}
      role="presentation"
    >
      <div className="logo-reveal__stage">
        <AnimatedWordmark
          className="logo-reveal__lockup"
          markHeight="clamp(3rem, 12vw, 8rem)"
          markOnly={!showWordmark}
        />
      </div>
      <div className="logo-reveal__flood" data-flood aria-hidden="true" />
      <button
        type="button"
        className="logo-reveal__skip"
        data-skip
        onClick={skip}
        aria-label="Skip intro"
      >
        Skip
      </button>
    </div>
  );
}
