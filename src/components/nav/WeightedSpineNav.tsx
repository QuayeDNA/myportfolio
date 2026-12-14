import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Wordmark } from "@/components/brand/Wordmark";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { NAV_ITEMS, SPRING_TWEENS, type NavSpring } from "./navMotion";
import "./weighted-spine-nav.css";

gsap.registerPlugin(useGSAP);

const SPINE_QUERY = "(max-width: 720px)";

type SpineLayout = "vertical" | "horizontal";

function getLayout(): SpineLayout {
  if (typeof window === "undefined" || !window.matchMedia) return "vertical";
  return window.matchMedia(SPINE_QUERY).matches ? "horizontal" : "vertical";
}

const WEIGHT = {
  rest: 500,
  engaged: 800,
} as const;

const TRACKING = {
  rest: "0.01em",
  engaged: "-0.015em",
} as const;

interface WeightedSpineNavProps {
  spring?: NavSpring;
  forceReduced?: boolean;
}

interface Target {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function WeightedSpineNav({
  spring = "balanced",
  forceReduced = false,
}: WeightedSpineNavProps) {
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const tabRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>());
  const moveTabRef = useRef<((id: string) => void) | null>(null);
  const hoveredRef = useRef<string | null>(null);
  const reduced = useReducedMotion(forceReduced);
  const [layout, setLayout] = useState<SpineLayout>(getLayout);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState(NAV_ITEMS[0]?.id ?? "");
  const activeRef = useRef(activeId);
  activeRef.current = activeId;
  const engagedId = hoveredId ?? activeId;

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const query = window.matchMedia(SPINE_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      setLayout(event.matches ? "horizontal" : "vertical");
    };
    setLayout(query.matches ? "horizontal" : "vertical");
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const setLinkWeight = (id: string, engaged: boolean, animate: boolean) => {
    const link = linkRefs.current.get(id);
    if (!link) return;
    gsap.to(link, {
      fontWeight: engaged ? WEIGHT.engaged : WEIGHT.rest,
      letterSpacing: engaged ? TRACKING.engaged : TRACKING.rest,
      duration: animate && !reduced ? 0.36 : 0,
      ease: "power3.out",
      overwrite: "auto",
      onComplete: () => {
        if ((hoveredRef.current ?? activeRef.current) === id) {
          moveTabRef.current?.(id);
        }
      },
    });
  };

  const applyWeights = (animate: boolean) => {
    const engaged = hoveredRef.current ?? activeId;
    for (const item of NAV_ITEMS) {
      setLinkWeight(item.id, item.id === engaged, animate);
    }
  };

  useGSAP(
    () => {
      const list = listRef.current;
      const tab = tabRef.current;
      if (!list || !tab) return;

      const getTarget = (id: string): Target => {
        const link = linkRefs.current.get(id);
        if (!link) return { x: 0, y: 0, width: 0, height: 0 };
        const listRect = list.getBoundingClientRect();
        const linkRect = link.getBoundingClientRect();

        if (layout === "vertical") {
          return {
            x: 0,
            y: linkRect.top - listRect.top,
            width: listRect.width + 7,
            height: linkRect.height,
          };
        }

        return {
          x: linkRect.left - listRect.left,
          y: linkRect.bottom - listRect.top - 3,
          width: linkRect.width,
          height: 3,
        };
      };

      const xTo = reduced
        ? null
        : gsap.quickTo(tab, "x", SPRING_TWEENS[spring]);
      const yTo = reduced
        ? null
        : gsap.quickTo(tab, "y", SPRING_TWEENS[spring]);
      const widthTo = reduced
        ? null
        : gsap.quickTo(tab, "width", {
            duration: 0.28,
            ease: "power3.out",
          });
      const heightTo = reduced
        ? null
        : gsap.quickTo(tab, "height", {
            duration: 0.22,
            ease: "power3.out",
          });

      const moveTo = (id: string) => {
        const target = getTarget(id);
        if (xTo) xTo(target.x);
        else gsap.set(tab, { x: target.x });
        if (yTo) yTo(target.y);
        else gsap.set(tab, { y: target.y });
        if (widthTo) widthTo(target.width);
        else gsap.set(tab, { width: target.width });
        if (heightTo) heightTo(target.height);
        else gsap.set(tab, { height: target.height });
      };

      moveTo(hoveredRef.current ?? activeRef.current);
      moveTabRef.current = moveTo;

      const engaged = hoveredRef.current ?? activeRef.current;
      for (const item of NAV_ITEMS) {
        setLinkWeight(item.id, item.id === engaged, false);
      }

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
        yTo?.tween.kill();
        widthTo?.tween.kill();
        heightTo?.tween.kill();
        moveTabRef.current = null;
      };
    },
    {
      scope: navRef,
      dependencies: [spring, reduced, layout],
      revertOnUpdate: true,
    }
  );

  useLayoutEffect(() => {
    applyWeights(true);
    moveTabRef.current?.(hoveredRef.current ?? activeId);
  }, [activeId, reduced, layout]);

  const engage = (id: string) => {
    hoveredRef.current = id;
    setHoveredId(id);
    applyWeights(true);
    moveTabRef.current?.(id);
  };

  const release = (id: string) => {
    if (hoveredRef.current !== id) return;
    hoveredRef.current = null;
    setHoveredId(null);
    applyWeights(true);
    moveTabRef.current?.(activeRef.current);
  };

  return (
    <nav
      className="spine-nav"
      ref={navRef}
      aria-label="Primary"
      data-layout={layout}
      data-reduced={reduced ? "true" : undefined}
    >
      <a
        className="spine-nav__brand"
        href="#home"
        aria-label="DNA-Studios home"
        onClick={(event) => {
          event.preventDefault();
          setActiveId("home");
        }}
      >
        <Wordmark />
      </a>

      <div className="spine-nav__track">
        <span className="spine-nav__tab" ref={tabRef} aria-hidden="true" />
        <ul className="spine-nav__list" ref={listRef}>
          {NAV_ITEMS.map((item) => (
            <li key={item.id} className="spine-nav__item">
              <a
                className="spine-nav__link"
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
