import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Wordmark } from "@/components/brand/Wordmark";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { NAV_ITEMS, SPRING_TWEENS, type NavSpring } from "./navMotion";
import "./liquid-rail-nav.css";

gsap.registerPlugin(useGSAP);

interface LiquidRailNavProps {
  spring?: NavSpring;
  forceReduced?: boolean;
}

interface Target {
  x: number;
  width: number;
}

interface FluidControls {
  stretch: (value: number) => void;
  skew: (value: number) => void;
  wake: (x: number) => void;
  reset: () => void;
}

export function LiquidRailNav({
  spring = "balanced",
  forceReduced = false,
}: LiquidRailNavProps) {
  const navRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLSpanElement>(null);
  const wakeRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>());
  const moveBlobRef = useRef<((id: string) => void) | null>(null);
  const fluidRef = useRef<FluidControls | null>(null);
  const targetRef = useRef<Target>({ x: 0, width: 0 });
  const pointerRef = useRef({ x: 0, time: 0 });
  const settleTimer = useRef<number | null>(null);
  const hoveredRef = useRef<string | null>(null);
  const reduced = useReducedMotion(forceReduced);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState(NAV_ITEMS[0]?.id ?? "");
  const activeRef = useRef(activeId);
  activeRef.current = activeId;
  const engagedId = hoveredId ?? activeId;

  useEffect(
    () => () => {
      if (settleTimer.current != null) {
        window.clearTimeout(settleTimer.current);
      }
    },
    []
  );

  useGSAP(
    () => {
      const rail = railRef.current;
      const blob = blobRef.current;
      const wake = wakeRef.current;
      if (!rail || !blob || !wake) return;

      const getTarget = (id: string): Target => {
        const link = linkRefs.current.get(id);
        if (!link) return { x: 0, width: 0 };
        const railRect = rail.getBoundingClientRect();
        const linkRect = link.getBoundingClientRect();
        return {
          x: linkRect.left - railRect.left,
          width: linkRect.width,
        };
      };

      const xTo = reduced
        ? null
        : gsap.quickTo(blob, "x", SPRING_TWEENS[spring]);
      const widthTo = reduced
        ? null
        : gsap.quickTo(blob, "width", {
            duration: 0.3,
            ease: "power3.out",
          });
      const wakeXTo = reduced
        ? null
        : gsap.quickTo(wake, "x", {
            duration: 0.52,
            ease: "power3.out",
          });
      const wakeWidthTo = reduced
        ? null
        : gsap.quickTo(wake, "width", {
            duration: 0.3,
            ease: "power3.out",
          });
      const stretchTo = reduced
        ? null
        : gsap.quickTo(blob, "scaleX", {
            duration: 0.22,
            ease: "power2.out",
          });
      const skewTo = reduced
        ? null
        : gsap.quickTo(blob, "skewX", {
            duration: 0.22,
            ease: "power2.out",
          });
      const wakeStretchTo = reduced
        ? null
        : gsap.quickTo(wake, "scaleX", {
            duration: 0.28,
            ease: "power2.out",
          });

      const moveTo = (id: string) => {
        const target = getTarget(id);
        targetRef.current = target;
        if (xTo) xTo(target.x);
        else gsap.set(blob, { x: target.x });
        if (widthTo) widthTo(target.width);
        else gsap.set(blob, { width: target.width });
        if (wakeXTo) wakeXTo(target.x - 4);
        else gsap.set(wake, { x: target.x - 4 });
        if (wakeWidthTo) wakeWidthTo(target.width + 8);
        else gsap.set(wake, { width: target.width + 8 });
      };

      gsap.set(blob, { scaleX: 1, skewX: 0 });
      gsap.set(wake, { scaleX: 1, skewX: 0 });
      moveTo(hoveredRef.current ?? activeRef.current);
      moveBlobRef.current = moveTo;
      fluidRef.current = {
        stretch: (value) => {
          stretchTo?.(value);
          wakeStretchTo?.(value + 0.03);
        },
        skew: (value) => {
          skewTo?.(value);
        },
        wake: (x) => {
          wakeXTo?.(x);
        },
        reset: () => {
          stretchTo?.(1);
          skewTo?.(0);
          wakeStretchTo?.(1);
        },
      };

      const onResize = () =>
        moveTo(hoveredRef.current ?? activeRef.current);
      window.addEventListener("resize", onResize);

      let cancelled = false;
      document.fonts?.ready.then(() => {
        if (!cancelled) moveTo(hoveredRef.current ?? activeRef.current);
      });

      return () => {
        cancelled = true;
        window.removeEventListener("resize", onResize);
        xTo?.tween.kill();
        widthTo?.tween.kill();
        wakeXTo?.tween.kill();
        wakeWidthTo?.tween.kill();
        stretchTo?.tween.kill();
        skewTo?.tween.kill();
        wakeStretchTo?.tween.kill();
        moveBlobRef.current = null;
        fluidRef.current = null;
      };
    },
    {
      scope: navRef,
      dependencies: [spring, reduced],
      revertOnUpdate: true,
    }
  );

  useLayoutEffect(() => {
    moveBlobRef.current?.(hoveredRef.current ?? activeId);
  }, [activeId, reduced]);

  const settle = () => {
    if (settleTimer.current != null) {
      window.clearTimeout(settleTimer.current);
      settleTimer.current = null;
    }
    fluidRef.current?.reset();
    fluidRef.current?.wake(targetRef.current.x - 4);
  };

  const handlePointerEnter = (event: ReactPointerEvent<HTMLDivElement>) => {
    pointerRef.current = { x: event.clientX, time: performance.now() };
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    const now = performance.now();
    const previous = pointerRef.current;
    const elapsed = Math.max(16, now - previous.time);
    const velocity = (event.clientX - previous.x) / elapsed;
    pointerRef.current = { x: event.clientX, time: now };

    const stretch = Math.min(1.14, 1 + Math.abs(velocity) * 0.045);
    const skew = Math.max(-6, Math.min(6, velocity * 1.1));
    const trail = Math.max(-24, Math.min(24, velocity * 18));

    fluidRef.current?.stretch(stretch);
    fluidRef.current?.skew(skew);
    fluidRef.current?.wake(targetRef.current.x - 4 - trail);

    if (settleTimer.current != null) {
      window.clearTimeout(settleTimer.current);
    }
    settleTimer.current = window.setTimeout(() => {
      fluidRef.current?.reset();
      fluidRef.current?.wake(targetRef.current.x - 4);
      settleTimer.current = null;
    }, 120);
  };

  const engage = (id: string) => {
    hoveredRef.current = id;
    setHoveredId(id);
    moveBlobRef.current?.(id);
  };

  const release = (id: string) => {
    if (hoveredRef.current !== id) return;
    hoveredRef.current = null;
    setHoveredId(null);
    moveBlobRef.current?.(activeRef.current);
  };

  return (
    <nav
      className="liquid-nav"
      ref={navRef}
      aria-label="Primary"
      data-reduced={reduced ? "true" : undefined}
    >
      <a
        className="liquid-nav__brand"
        href="#home"
        aria-label="DNA-Studios home"
        onClick={(event) => {
          event.preventDefault();
          setActiveId("home");
        }}
      >
        <Wordmark />
      </a>

      <div
        className="liquid-nav__rail"
        ref={railRef}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={settle}
      >
        <span className="liquid-nav__wake" ref={wakeRef} aria-hidden="true" />
        <span className="liquid-nav__blob" ref={blobRef} aria-hidden="true" />
        <ul className="liquid-nav__list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id} className="liquid-nav__item">
              <a
                className="liquid-nav__link"
                href={item.href}
                ref={(node) => {
                  if (node) linkRefs.current.set(item.id, node);
                  else linkRefs.current.delete(item.id);
                }}
                data-engaged={engagedId === item.id ? "true" : undefined}
                aria-current={activeId === item.id ? "page" : undefined}
                onPointerEnter={() => engage(item.id)}
                onPointerLeave={() => release(item.id)}
                onFocus={() => engage(item.id)}
                onBlur={() => release(item.id)}
                onClick={(event) => {
                  event.preventDefault();
                  setActiveId(item.id);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
