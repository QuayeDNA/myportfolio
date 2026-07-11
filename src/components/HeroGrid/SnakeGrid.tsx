import { useEffect, useRef, useState } from "react";
import "../../tokens/snake.css"; // adjust path to wherever tokens/ actually lives in your project

/**
 * SnakeGrid — a self-playing, pathfinding snake that fills its
 * container, with an optional rectangular "wall" (excludeRect)
 * cut out of the bottom-left corner — used to carve out space for
 * the hero's name/headline so the grid becomes an L-shape rather
 * than covering the text.
 *
 * excludeRect is in pixels, relative to this component's own
 * container box: { left, top, right, bottom }. The rectangle is
 * always treated as touching the left and bottom edges of the
 * grid (i.e. only `right` and `top` actually matter) — that
 * matches "carve the text's corner out," not an arbitrary
 * floating rectangle. Pass `null` for a full rectangular grid.
 */

const CELL_SIZE = 28; // px
const TICK_MS = 150;
const MODES = ["game-dev", "graphic-design", "software-dev"] as const;
const DIRS = [
  { dx: 1, dy: 0 },
  { dx: -1, dy: 0 },
  { dx: 0, dy: 1 },
  { dx: 0, dy: -1 },
] as const;

type Cell = { x: number; y: number };
type ExcludeRect = { left: number; top: number; right: number; bottom: number } | null;

function key(c: Cell) {
  return `${c.x},${c.y}`;
}

function randomInt(max: number) {
  return Math.floor(Math.random() * max);
}

function wallCells(cols: number, rows: number, excludeRect: ExcludeRect): Set<string> {
  const wall = new Set<string>();
  if (!excludeRect) return wall;
  const colEnd = Math.min(cols, Math.ceil(excludeRect.right / CELL_SIZE));
  const rowStart = Math.max(0, Math.floor(excludeRect.top / CELL_SIZE));
  for (let x = 0; x < colEnd; x++) {
    for (let y = rowStart; y < rows; y++) {
      wall.add(`${x},${y}`);
    }
  }
  return wall;
}

function bfsPath(cols: number, rows: number, blocked: Set<string>, start: Cell, goal: Cell): Cell[] | null {
  const queue: Cell[] = [start];
  const cameFrom = new Map<string, Cell>();
  const visited = new Set<string>([key(start)]);

  while (queue.length) {
    const current = queue.shift()!;
    if (current.x === goal.x && current.y === goal.y) {
      const path = [current];
      let k = key(current);
      while (cameFrom.has(k)) {
        const prev = cameFrom.get(k)!;
        path.push(prev);
        k = key(prev);
      }
      return path.reverse();
    }
    for (const { dx, dy } of DIRS) {
      const next = { x: current.x + dx, y: current.y + dy };
      if (next.x < 0 || next.y < 0 || next.x >= cols || next.y >= rows) continue;
      const nk = key(next);
      if (visited.has(nk) || blocked.has(nk)) continue;
      visited.add(nk);
      cameFrom.set(nk, current);
      queue.push(next);
    }
  }
  return null;
}

function randomEmptyCell(cols: number, rows: number, blocked: Set<string>): Cell | null {
  const empties: Cell[] = [];
  for (let x = 0; x < cols; x++) {
    for (let y = 0; y < rows; y++) {
      if (!blocked.has(`${x},${y}`)) empties.push({ x, y });
    }
  }
  return empties.length ? empties[randomInt(empties.length)] : null;
}

interface GameState {
  cols: number;
  rows: number;
  snake: Cell[];
  fruit: Cell;
  alive: boolean;
}

function freshGame(cols: number, rows: number, wall: Set<string>): GameState {
  const head = randomEmptyCell(cols, rows, wall) ?? { x: 0, y: 0 };
  const snake: Cell[] = [head];
  let cur = head;
  for (let i = 0; i < 2; i++) {
    const cand = { x: cur.x - 1, y: cur.y };
    if (cand.x >= 0 && !wall.has(key(cand))) {
      snake.push(cand);
      cur = cand;
    } else {
      snake.push(cur); // tight corner fallback — rare, harmless
    }
  }
  const blocked = new Set([...snake.map(key), ...wall]);
  const fruit = randomEmptyCell(cols, rows, blocked) ?? head;
  return { cols, rows, snake, fruit, alive: true };
}

interface SnakeGridProps {
  excludeRect?: ExcludeRect;
}

export function SnakeGrid({ excludeRect = null }: SnakeGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<GameState | null>(null);
  const wallRef = useRef<Set<string>>(new Set());
  const modeIndexRef = useRef(0);
  const [, forceRender] = useState(0);
  const [dims, setDims] = useState<{ cols: number; rows: number; width: number; height: number } | null>(null);

  // Measure container, compute grid dimensions.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      const cols = Math.max(4, Math.floor(width / CELL_SIZE));
      const rows = Math.max(4, Math.floor(height / CELL_SIZE));
      setDims((prev) =>
        prev && prev.cols === cols && prev.rows === rows && prev.width === width && prev.height === height
          ? prev
          : { cols, rows, width, height }
      );
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Rebuild the wall + restart whenever dims or the excluded text
  // rectangle change (font load, resize, name text changing, etc).
  useEffect(() => {
    if (!dims) return;
    wallRef.current = wallCells(dims.cols, dims.rows, excludeRect);
    gameRef.current = freshGame(dims.cols, dims.rows, wallRef.current);
    forceRender((n) => n + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dims, excludeRect?.left, excludeRect?.top, excludeRect?.right, excludeRect?.bottom]);

  // Game loop.
  useEffect(() => {
    if (!dims) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return; // static first frame only, no ticking

    const interval = setInterval(() => {
      const game = gameRef.current;
      if (!game || !game.alive) return;

      const { cols, rows, snake, fruit } = game;
      const wall = wallRef.current;
      const head = snake[0];

      const blocked = new Set([...snake.slice(0, -1).map(key), ...wall]);

      // Every safe adjacent cell, computed up front rather than only as
      // a BFS fallback — needed both for the fallback itself and for
      // the small chance below of deliberately NOT taking the optimal
      // route.
      const safeMoves = DIRS.map(({ dx, dy }) => ({ x: head.x + dx, y: head.y + dy })).filter(
        (c) => c.x >= 0 && c.y >= 0 && c.x < cols && c.y < rows && !blocked.has(key(c))
        // Note: no `key(c) !== key(tail)` check — `blocked` already
        // excludes the tail (it's `snake.slice(0, -1)`), since the tail
        // vacates that cell this tick unless the snake is growing.
        // Re-excluding it here was a real bug: it made the one cell
        // most likely to be the snake's only escape route count as
        // unsafe, triggering "death" with no actual collision.
      );

      const path = bfsPath(cols, rows, blocked, head, fruit);

      // A perfect shortest-path solver rarely traps itself, so on a
      // board that's large relative to the snake's length it can grow
      // for a very long time without ever dying — which read as "death
      // never triggers." A small chance of taking a random safe move
      // instead of the optimal one both looks less robotic and
      // meaningfully raises the odds of a genuine self-trap happening.
      const RANDOM_MOVE_CHANCE = 0.1;
      const takeRandomMove = safeMoves.length > 0 && Math.random() < RANDOM_MOVE_CHANCE;

      let next: Cell | null = null;
      if (takeRandomMove) {
        next = safeMoves[randomInt(safeMoves.length)];
      } else if (path && path.length > 1) {
        next = path[1];
      } else if (safeMoves.length > 0) {
        next = safeMoves[randomInt(safeMoves.length)];
      }

      const endLife = () => {
        game.alive = false;
        forceRender((n) => n + 1);
        setTimeout(() => {
          modeIndexRef.current = (modeIndexRef.current + 1) % MODES.length;
          gameRef.current = freshGame(cols, rows, wall);
          forceRender((n) => n + 1);
        }, 380);
      };

      if (!next) {
        endLife();
        return;
      }

      const ateFruit = next.x === fruit.x && next.y === fruit.y;
      const newSnake = [next, ...snake.slice(0, ateFruit ? undefined : -1)];

      // On a large open board, a real self-trap can take a long time
      // even with the imperfection above. Cap growth at roughly half
      // the playable board and end the life there anyway — a clean
      // "it won," so a restart (and the next mode color) is always
      // guaranteed within a bounded, felt amount of time.
      const playableCells = cols * rows - wall.size;
      const maxLength = Math.max(12, Math.floor(playableCells * 0.5));
      if (newSnake.length >= maxLength) {
        endLife();
        return;
      }

      let newFruit = fruit;
      if (ateFruit) {
        const occupied = new Set([...newSnake.map(key), ...wall]);
        const spot = randomEmptyCell(cols, rows, occupied);
        if (!spot) {
          endLife();
          return;
        }
        newFruit = spot;
      }

      gameRef.current = { cols, rows, snake: newSnake, fruit: newFruit, alive: true };
      forceRender((n) => n + 1);
    }, TICK_MS);

    return () => clearInterval(interval);
  }, [dims]);

  const game = gameRef.current;
  const mode = MODES[modeIndexRef.current];

  const clipPath =
    excludeRect && dims
      ? `polygon(0 0, 100% 0, 100% 100%, ${(excludeRect.right / dims.width) * 100}% 100%, ${
          (excludeRect.right / dims.width) * 100
        }% ${(excludeRect.top / dims.height) * 100}%, 0 ${(excludeRect.top / dims.height) * 100}%)`
      : undefined;

  return (
    <div
      ref={containerRef}
      className="snake-grid"
      data-mode={mode}
      data-alive={game?.alive ?? true}
      style={
        {
          "--cell-size": `${CELL_SIZE}px`,
          clipPath,
        } as React.CSSProperties
      }
    >
      {game && (
        <div className="snake-layer">
          {game.snake.map((seg, i) => (
            <div
              key={i}
              className={`snake-segment ${i === 0 ? "snake-segment--head" : "snake-segment--body"}`}
              style={
                {
                  "--seg-x": `${seg.x * CELL_SIZE}px`,
                  "--seg-y": `${seg.y * CELL_SIZE}px`,
                } as React.CSSProperties
              }
            />
          ))}
          <div
            className="snake-fruit"
            style={
              {
                "--fruit-x": `${game.fruit.x * CELL_SIZE}px`,
                "--fruit-y": `${game.fruit.y * CELL_SIZE}px`,
              } as React.CSSProperties
            }
          />
        </div>
      )}
    </div>
  );
}