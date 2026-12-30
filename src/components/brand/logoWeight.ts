import gsap from "gsap";
import { MARK_SQUARE } from "./monogramPaths";
import { MOTION } from "@/tokens/motion";
import { easeOut } from "./motionEase";

const SQUARE_CENTER = {
  x: MARK_SQUARE.x + MARK_SQUARE.width / 2,
  y: MARK_SQUARE.y + MARK_SQUARE.height / 2,
} as const;

export const SQUARE_SEED = {
  x: SQUARE_CENTER.x,
  y: SQUARE_CENTER.y,
  width: 0,
  height: 0,
  rx: 0,
} as const;

export const SQUARE_FINAL = {
  x: MARK_SQUARE.x,
  y: MARK_SQUARE.y,
  width: MARK_SQUARE.width,
  height: MARK_SQUARE.height,
  rx: MARK_SQUARE.rx,
} as const;

export function squareAt(size: number) {
  const scale = size / MARK_SQUARE.width;

  return {
    x: SQUARE_CENTER.x - size / 2,
    y: SQUARE_CENTER.y - size / 2,
    width: size,
    height: size,
    rx: MARK_SQUARE.rx * scale,
  };
}

export const SQUARE_PING = squareAt(MOTION.weight.ping);

export function initStrokes(
  strokes: SVGPathElement[],
  lengths: number[],
  drawn: boolean
) {
  strokes.forEach((stroke, index) => {
    const length = lengths[index] ?? 0;
    stroke.setAttribute("stroke-width", String(MOTION.weight.hairline));
    stroke.setAttribute(
      "stroke-dasharray",
      `${length} ${length * 2 + 80}`
    );
    stroke.setAttribute(
      "stroke-dashoffset",
      drawn ? "0" : String(length + 4)
    );
  });
}

export function initBeads(beads: SVGPathElement[], lengths: number[]) {
  beads.forEach((bead, index) => {
    const length = lengths[index] ?? 0;
    bead.setAttribute("stroke-width", String(MOTION.weight.bead));
    bead.setAttribute(
      "stroke-dasharray",
      `${MOTION.weight.bead} ${length + MOTION.weight.bead}`
    );
    bead.setAttribute("stroke-dashoffset", String(-length));
  });
}

function wordmarkLayers(chars: HTMLElement[]) {
  const light: HTMLElement[] = [];
  const bold: HTMLElement[] = [];

  chars.forEach((char) => {
    const lightLayer = char.querySelector<HTMLElement>("[data-char-light]");
    const boldLayer = char.querySelector<HTMLElement>("[data-char-inner]");

    if (lightLayer) light.push(lightLayer);
    if (boldLayer) bold.push(boldLayer);
  });

  return { light, bold };
}

export function finalMark(
  strokes: SVGPathElement[],
  square: SVGRectElement | undefined,
  ping: SVGRectElement | undefined,
  divider: HTMLElement | undefined,
  chars: HTMLElement[],
  showWordmark: boolean
) {
  strokes.forEach((stroke) => {
    stroke.setAttribute("stroke-width", String(MOTION.weight.final));
    stroke.setAttribute("stroke-dashoffset", "0");
    stroke.setAttribute("stroke-dasharray", "9999 9999");
  });

  if (square) gsap.set(square, { attr: SQUARE_FINAL, opacity: 1 });
  if (ping) gsap.set(ping, { opacity: 0 });

  if (showWordmark) {
    if (divider) gsap.set(divider, { scaleY: 1, transformOrigin: "center" });
    if (chars.length) {
      const { light, bold } = wordmarkLayers(chars);
      gsap.set(light, { opacity: 1 });
      gsap.set(bold, { opacity: 1 });
    }
  }
}

export function swell(
  tl: gsap.core.Timeline,
  divider: HTMLElement | undefined,
  chars: HTMLElement[],
  at: number
) {
  if (divider) {
    tl.to(
      divider,
      {
        scaleY: 1,
        transformOrigin: "center",
        duration: MOTION.swell.divider,
        ease: easeOut,
      },
      at - 0.07
    );
  }

  if (chars.length) {
    const { light, bold } = wordmarkLayers(chars);
    const vars = {
      opacity: 1,
      duration: MOTION.swell.letters,
      ease: easeOut,
      stagger: MOTION.swell.stagger,
    };

    if (light.length) tl.to(light, vars, at);
    if (bold.length) tl.to(bold, vars, at);
  }
}

export function finishLoader(
  tl: gsap.core.Timeline,
  strokes: SVGPathElement[],
  square: SVGRectElement | undefined,
  ping: SVGRectElement | undefined,
  divider: HTMLElement | undefined,
  chars: HTMLElement[],
  showWordmark: boolean,
  lockup?: HTMLElement,
  lockupShift = 0
) {
  if (square) {
    tl.set(square, { attr: SQUARE_SEED, opacity: 1 }, 0);
    tl.to(
      square,
      {
        attr: SQUARE_FINAL,
        duration: MOTION.loader.finish,
        ease: "back.out(2.6)",
      },
      0
    );
  }

  if (strokes.length) {
    tl.to(
      strokes,
      {
        attr: { "stroke-width": MOTION.weight.final },
        duration: MOTION.loader.finishWeight,
        ease: "power1.out",
      },
      0
    );
  }

  if (ping) {
    tl.fromTo(
      ping,
      { attr: SQUARE_FINAL, opacity: 0.9 },
      {
        attr: SQUARE_PING,
        opacity: 0,
        duration: MOTION.loader.ping,
        ease: "power2.out",
      },
      0.05
    );
  }

  if (showWordmark && lockup && lockupShift > 0) {
    tl.to(
      lockup,
      {
        x: 0,
        duration: MOTION.swell.letters,
        ease: "power2.inOut",
      },
      0.3
    );
  }

  if (showWordmark) swell(tl, divider, chars, 0.3);
}

export function pulseSquare(
  tl: gsap.core.Timeline,
  square: SVGRectElement | undefined,
  at: number,
  big: boolean
) {
  if (!square) return;

  tl.to(
    square,
    {
      attr: squareAt(big ? 49 : 44),
      duration: 0.08,
      ease: "power2.out",
    },
    at
  ).to(
    square,
    {
      attr: SQUARE_FINAL,
      duration: big ? 0.4 : 0.2,
      ease: big ? "elastic.out(1,0.4)" : "power2.out",
    },
    at + 0.08
  );
}

export function bead(
  tl: gsap.core.Timeline,
  element: SVGPathElement | undefined,
  length: number,
  at: number,
  duration: number
) {
  if (!element) return;

  tl.fromTo(
    element,
    { attr: { "stroke-dashoffset": -length } },
    {
      attr: { "stroke-dashoffset": MOTION.weight.bead },
      duration,
      ease: "power2.in",
    },
    at
  );
}
