import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Wordmark } from "@/components/brand/Wordmark";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  NAV_ITEMS,
  SPRING_TWEENS,
  type NavSpring,
} from "./navMotion";
import "./weight-flow-nav.css";

gsap.registerPlugin(useGSAP);

const WEIGHT = {
  rest: 500,
  engaged: 800,
} as const;

const TRACKING = {
  rest: "0.01em",
  engaged: "-0.02em",
} as const;

interface WeightFlowNavProps {
  spring?: NavSpring;
  forceReduced?: boolean;
}

export function WeightFlowNav({
  spring = "balanced",
  forceReduced = false,
}: WeightFlowNavProps) {
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>());
  const moveMarkerRef = useRef<((id: string) => void) | null>(null);
  const hoveredRef = useRef<string | null>(null);
  const reduced = useReducedMotion(forceReduced);
  const [activeId, setActiveId] = useState(NAV_ITEMS[0]?.id ?? "");
  const activeRef = useRef(activeId);
  activeRef.current = activeId;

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
          moveMarkerRef.current?.(id);
        }
      },
    });
  };

  const applyWeights = (animate: boolean) => {
    const engagedId = hoveredRef.current ?? activeId;
    for (const item of NAV_ITEMS) {
      setLinkWeight(item.id, item.id === engagedId, animate);
    }
  };

  useGSAP(
    () => {
      const list = listRef.current;
      const marker = markerRef.current;
      if (!list || !marker) return;

      const getTargetX = (id: string) => {
        const link = linkRefs.current.get(id);
        if (!link) return 0;
        const listRect = list.getBoundingClientRect();
        const linkRect = link.getBoundingClientRect();
        return (
          linkRect.left -
          listRect.left +
          linkRect.width / 2 -
          marker.offsetWidth / 2
        );
      };

      const springX = reduced
        ? null
        : gsap.quickTo(marker, "x", SPRING_TWEENS[spring]);

      const moveTo = (id: string) => {
        if (springX) springX(getTargetX(id));
        else gsap.set(marker, { x: getTargetX(id) });
      };

      gsap.set(marker, {
        x: getTargetX(hoveredRef.current ?? activeRef.current),
      });
      moveMarkerRef.current = moveTo;

      const engagedId = hoveredRef.current ?? activeRef.current;
      for (const item of NAV_ITEMS) {
        setLinkWeight(item.id, item.id === engagedId, false);
      }

      return () => {
        springX?.tween.kill();
        moveMarkerRef.current = null;
      };
    },
    {
      scope: navRef,
      dependencies: [spring, reduced],
      revertOnUpdate: true,
    }
  );

  useLayoutEffect(() => {
    applyWeights(true);
    moveMarkerRef.current?.(hoveredRef.current ?? activeId);
  }, [activeId, reduced]);

  const engage = (id: string) => {
    hoveredRef.current = id;
    applyWeights(true);
    moveMarkerRef.current?.(id);
  };

  const release = (id: string) => {
    if (hoveredRef.current === id) {
      hoveredRef.current = null;
    }
    applyWeights(true);
    moveMarkerRef.current?.(activeRef.current);
  };

  return (
    <nav className="weight-nav" ref={navRef} aria-label="Primary">
      <a
        className="weight-nav__brand"
        href="#home"
        aria-label="DNA-Studios home"
        onClick={(event) => {
          event.preventDefault();
          setActiveId("home");
        }}
      >
        <Wordmark />
      </a>

      <ul className="weight-nav__list" ref={listRef}>
        {NAV_ITEMS.map((item) => (
          <li key={item.id} className="weight-nav__item">
            <a
              className="weight-nav__link"
              href={item.href}
              ref={(node) => {
                if (node) linkRefs.current.set(item.id, node);
                else linkRefs.current.delete(item.id);
              }}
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
        <span className="weight-nav__marker" ref={markerRef} aria-hidden="true" />
      </ul>
    </nav>
  );
}
