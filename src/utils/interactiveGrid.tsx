import { useCallback, useEffect, useRef, useState } from "react";

const COLS = 6;
const ROWS = 6;

type GridMode = "idle" | "hover" | "leaving";

type GridState = {
  mode: GridMode;
  mouseX: number;
  mouseY: number;
  orbX: number;
  orbY: number;
  orbVX: number;
  orbVY: number;
  trackX: number;
  trackY: number;
  modeLerp: number;
  glowAlpha: number;
};

function CrosshairCursor({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const cursor = cursorRef.current;
    if (!container || !cursor) return;

    const onMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      cursor.style.left = `${e.clientX - rect.left}px`;
      cursor.style.top = `${e.clientY - rect.top}px`;
    };

    const onEnter = () => setVisible(true);
    const onLeave = () => setVisible(false);

    container.addEventListener("mousemove", onMove);
    container.addEventListener("mouseenter", onEnter);
    container.addEventListener("mouseleave", onLeave);

    return () => {
      container.removeEventListener("mousemove", onMove);
      container.removeEventListener("mouseenter", onEnter);
      container.removeEventListener("mouseleave", onLeave);
    };
  }, [containerRef]);

  return (
    <div
      ref={cursorRef}
      className="grid-cursor"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="11" stroke="rgba(200,82,26,0.7)" strokeWidth="1" fill="none" />
        <line x1="14" y1="2" x2="14" y2="10" stroke="rgba(244,240,230,0.9)" strokeWidth="1.2" />
        <line x1="14" y1="18" x2="14" y2="26" stroke="rgba(244,240,230,0.9)" strokeWidth="1.2" />
        <line x1="2" y1="14" x2="10" y2="14" stroke="rgba(244,240,230,0.9)" strokeWidth="1.2" />
        <line x1="18" y1="14" x2="26" y2="14" stroke="rgba(244,240,230,0.9)" strokeWidth="1.2" />
        <circle cx="14" cy="14" r="2" fill="rgba(200,82,26,0.9)" />
      </svg>
    </div>
  );
}

export function InteractiveGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const stateRef = useRef<GridState>({
    mode: "idle",
    mouseX: 0.5,
    mouseY: 0.5,
    orbX: 0.3,
    orbY: 0.3,
    orbVX: 0.0007,
    orbVY: 0.0005,
    trackX: 0.5,
    trackY: 0.5,
    modeLerp: 0,
    glowAlpha: 0.0,
  });

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const W = rect.width;
    const H = rect.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const s = stateRef.current;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    if (s.mode === "idle" || s.mode === "leaving") {
      s.orbX += s.orbVX;
      s.orbY += s.orbVY;

      if (s.orbX <= 0.02 || s.orbX >= 0.98) {
        s.orbVX *= -1;
        s.orbVX += (Math.random() - 0.5) * 0.0003;
        s.orbX = Math.max(0.02, Math.min(0.98, s.orbX));
      }
      if (s.orbY <= 0.02 || s.orbY >= 0.98) {
        s.orbVY *= -1;
        s.orbVY += (Math.random() - 0.5) * 0.0003;
        s.orbY = Math.max(0.02, Math.min(0.98, s.orbY));
      }
    }

    const modeTarget = s.mode === "hover" ? 1 : 0;
    s.modeLerp += (modeTarget - s.modeLerp) * 0.06;

    const alphaTarget = 1;
    s.glowAlpha += (alphaTarget - s.glowAlpha) * 0.04;

    if (s.mode === "hover") {
      s.trackX += (s.mouseX - s.trackX) * 0.08;
      s.trackY += (s.mouseY - s.trackY) * 0.08;
    } else {
      s.trackX += (s.orbX - s.trackX) * 0.04;
      s.trackY += (s.orbY - s.trackY) * 0.04;
    }

    const glowX = (s.orbX * (1 - s.modeLerp) + s.trackX * s.modeLerp) * W;
    const glowY = (s.orbY * (1 - s.modeLerp) + s.trackY * s.modeLerp) * H;

    const idleRadius = Math.min(W, H) * 0.28;
    const hoverRadius = Math.min(W, H) * 0.42;
    const glowRadius = idleRadius + (hoverRadius - idleRadius) * s.modeLerp;

    const grd = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, glowRadius);
    const baseAlpha = s.glowAlpha;
    const coreAlpha = 0.55 + 0.35 * s.modeLerp;
    const cr = Math.round(244 + (200 - 244) * s.modeLerp);
    const cg = Math.round(240 + (82 - 240) * s.modeLerp);
    const cb = Math.round(230 + (26 - 230) * s.modeLerp);
    const coreColor = `rgba(${cr},${cg},${cb},${coreAlpha * baseAlpha})`;

    grd.addColorStop(0, coreColor);
    grd.addColorStop(0.35, `rgba(${cr},${cg},${cb},${0.18 * baseAlpha})`);
    grd.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);

    ctx.save();
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, W, H);

    ctx.globalCompositeOperation = "destination-in";
    ctx.strokeStyle = "rgba(255,255,255,1)";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "square";

    for (let c = 0; c <= COLS; c++) {
      const x = Math.round((c / COLS) * W) + 0.5;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let r = 0; r <= ROWS; r++) {
      const y = Math.round((r / ROWS) * H) + 0.5;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    ctx.restore();

    rafRef.current = requestAnimationFrame(draw);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    };

    const ro = new ResizeObserver(updateSize);
    ro.observe(container);
    updateSize();

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, [draw]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    stateRef.current.mouseX = (e.clientX - rect.left) / rect.width;
    stateRef.current.mouseY = (e.clientY - rect.top) / rect.height;
    stateRef.current.mode = "hover";
  }, []);

  const handleMouseLeave = useCallback(() => {
    stateRef.current.mode = "leaving";
    setTimeout(() => {
      if (stateRef.current.mode === "leaving") {
        stateRef.current.mode = "idle";
      }
    }, 1200);
  }, []);

  return (
    <div
      ref={containerRef}
      className="grid-panel relative min-h-[260px] overflow-hidden bg-ink p-8 lg:p-9"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ cursor: "none" }}
    >
      <div
        className="pointer-events-none absolute inset-0 grid opacity-[0.07]"
        style={{
          gridTemplateColumns: `repeat(${COLS}, 1fr)`,
          gridTemplateRows: `repeat(${ROWS}, 1fr)`,
        }}
        aria-hidden="true"
      >
        {Array.from({ length: COLS * ROWS }).map((_, i) => (
          <span key={i} className="border-b border-r border-paper" />
        ))}
      </div>

      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 w-full h-full"
        aria-hidden="true"
      />

      <style>{`
        .grid-panel { cursor: none !important; }
        .grid-cursor {
          position: absolute;
          pointer-events: none;
          transform: translate(-50%, -50%);
          transition: opacity 0.2s;
          z-index: 10;
        }
      `}</style>

      <div className="relative z-10 flex h-full flex-col justify-end gap-3 pointer-events-none">
        <span className="inline-flex w-fit items-center gap-2 border border-available/40 bg-available/10 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em] text-available">
          <span className="h-1.5 w-1.5 bg-available animate-pulse-availability" />
          Open to new projects
        </span>
        <h2 className="font-display text-[34px] font-black leading-[1.22] !text-paper">
          Full-Stack Dev
          <br />
          Game Dev
          <br />
          <em className="text-accent not-italic opacity-80">&amp; Design</em>
        </h2>
        <p className="font-mono text-xs uppercase tracking-[0.1em] text-paper/50">
          End-to-end · Accra to global
        </p>
      </div>

      <CrosshairCursor containerRef={containerRef} />
    </div>
  );
}
