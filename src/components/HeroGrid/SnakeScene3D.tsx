import { useEffect, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

/**
 * Isometric voxel snake — same grid logic as the original CSS
 * SnakeGrid, rendered as real extruded boxes in a WebGL scene
 * instead of positioned <div>s. Game state (BFS pathfinding, tick
 * loop, wall carving) is unchanged in spirit from the 2D version;
 * only the rendering layer is new.
 */

const CUBE = 1;              // world units per grid cell
const BODY_HEIGHT = 0.55;
const HEAD_HEIGHT = 0.8;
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

function wallCells(cols: number, rows: number, excludeRect: ExcludeRect, cellPx: number): Set<string> {
  const wall = new Set<string>();
  if (!excludeRect || !cellPx) return wall;
  const colEnd = Math.min(cols, Math.ceil(excludeRect.right / cellPx));
  const rowStart = Math.max(0, Math.floor(excludeRect.top / cellPx));
  for (let x = 0; x < colEnd; x++) {
    for (let y = rowStart; y < rows; y++) wall.add(`${x},${y}`);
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
  for (let x = 0; x < cols; x++)
    for (let y = 0; y < rows; y++)
      if (!blocked.has(`${x},${y}`)) empties.push({ x, y });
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
      snake.push(cur);
    }
  }
  const blocked = new Set([...snake.map(key), ...wall]);
  const fruit = randomEmptyCell(cols, rows, blocked) ?? head;
  return { cols, rows, snake, fruit, alive: true };
}

// ---- rendering helpers -------------------------------------------------

/** Grid coords -> world coords, centered on the origin so the
 * orthographic camera's lookAt(0,0,0) frames the whole board. */
function toWorld(cell: Cell, cols: number, rows: number): [number, number] {
  return [cell.x - cols / 2 + 0.5, cell.y - rows / 2 + 0.5];
}

function FloorBed({ cols, rows, color }: { cols: number; rows: number; color: string }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const FLOOR_HEIGHT = 0.22;
  const GAP = 0.88; // cube footprint as a fraction of the cell — leaves a seam

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    let i = 0;
    for (let x = 0; x < cols; x++) {
      for (let z = 0; z < rows; z++) {
        // Same formula as toWorld() below, so floor cubes and the
        // snake/fruit are guaranteed to line up on the same grid —
        // no independent gridHelper math to drift out of sync.
        const wx = x - cols / 2 + 0.5;
        const wz = z - rows / 2 + 0.5;
        dummy.position.set(wx, FLOOR_HEIGHT / 2, wz);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        i++;
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [cols, rows]);

  return (
    <>
      {/* Dark base plane — shows through the gaps between floor
          cubes as clean black seam lines, cheaper than outlining
          every one of cols*rows cube edges individually. */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[cols, rows]} />
        <meshStandardMaterial color="#050505" roughness={1} />
      </mesh>

      <instancedMesh ref={meshRef} args={[undefined, undefined, cols * rows]} receiveShadow castShadow>
        <boxGeometry args={[GAP, FLOOR_HEIGHT, GAP]} />
        <meshStandardMaterial color={color} roughness={0.6} flatShading />
      </instancedMesh>
    </>
  );
}

function Voxel({
  cell,
  cols,
  rows,
  height,
  color,
}: {
  cell: Cell;
  cols: number;
  rows: number;
  height: number;
  color: string;
}) {
  const [wx, wz] = toWorld(cell, cols, rows);
  return (
    <mesh position={[wx, height / 2, wz]} castShadow receiveShadow>
      <boxGeometry args={[CUBE * 0.92, height, CUBE * 0.92]} />
      <meshStandardMaterial color={color} roughness={0.5} metalness={0.05} />
    </mesh>
  );
}

/**
 * Double-clicking the canvas snaps the camera back to the auto-fit
 * isometric framing. OrbitControls (makeDefault) exposes the instance
 * it created as state.controls; its constructor snapshot the pose at
 * mount, which is exactly the auto-fit we want as the anchor.
 */
function ResetView() {
  const gl = useThree((s) => s.gl);
  const controls = useThree((s) => s.controls) as { reset: () => void; update: () => void } | null;

  useEffect(() => {
    const el = gl.domElement;
    const onDoubleClick = () => {
      controls?.reset();
      controls?.update();
    };
    el.addEventListener("dblclick", onDoubleClick);
    return () => el.removeEventListener("dblclick", onDoubleClick);
  }, [gl, controls]);

  return null;
}

// ---- main component -----------------------------------------------------

interface SnakeScene3DProps {
  excludeRect?: ExcludeRect;
}

export function SnakeScene3D({ excludeRect = null }: SnakeScene3DProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState<{ cols: number; rows: number; widthPx: number; heightPx: number } | null>(
    null
  );
  const gameRef = useRef<GameState | null>(null);
  const wallRef = useRef<Set<string>>(new Set());
  const modeIndexRef = useRef(0);
  const [, setTick] = useState(0);

  const MIN_CELLS = 8;
  const MAX_CELLS = 26;
  const TARGET_CELL_PX = 30; // baseline density — raise to shrink the grid, lower to grow it
  
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      // Square board: cols === rows always (2x2, 8x8, 20x20…). The side
      // length is driven by the smaller container dimension so the board
      // never overflows either axis.
      const side = Math.min(width, height);
      const n = Math.min(MAX_CELLS, Math.max(MIN_CELLS, Math.round(side / TARGET_CELL_PX)));
      setDims((prev) =>
        prev && prev.cols === n && prev.rows === n && prev.widthPx === width && prev.heightPx === height
          ? prev
          : { cols: n, rows: n, widthPx: width, heightPx: height }
      );
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!dims) return;
    // Square cells (CUBE = 1): a cell's screen size is the square side
    // divided by n, identical on both axes.
    const cellPx = Math.min(dims.widthPx, dims.heightPx) / dims.cols;
    wallRef.current = wallCells(dims.cols, dims.rows, excludeRect, cellPx);
    gameRef.current = freshGame(dims.cols, dims.rows, wallRef.current);
    setTick((n) => n + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dims, excludeRect?.left, excludeRect?.top, excludeRect?.right, excludeRect?.bottom]);

  useEffect(() => {
    if (!dims) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const interval = setInterval(() => {
      const game = gameRef.current;
      if (!game || !game.alive) return;
      const { cols, rows, snake, fruit } = game;
      const wall = wallRef.current;
      const head = snake[0];
      const blocked = new Set([...snake.slice(0, -1).map(key), ...wall]);

      const safeMoves = DIRS.map(({ dx, dy }) => ({ x: head.x + dx, y: head.y + dy })).filter(
        (c) => c.x >= 0 && c.y >= 0 && c.x < cols && c.y < rows && !blocked.has(key(c))
      );
      const path = bfsPath(cols, rows, blocked, head, fruit);
      const takeRandomMove = safeMoves.length > 0 && Math.random() < 0.1;

      let next: Cell | null = null;
      if (takeRandomMove) next = safeMoves[randomInt(safeMoves.length)];
      else if (path && path.length > 1) next = path[1];
      else if (safeMoves.length > 0) next = safeMoves[randomInt(safeMoves.length)];

      const endLife = () => {
        game.alive = false;
        setTick((n) => n + 1);
        setTimeout(() => {
          modeIndexRef.current = (modeIndexRef.current + 1) % MODES.length;
          gameRef.current = freshGame(cols, rows, wall);
          setTick((n) => n + 1);
        }, 380);
      };

      if (!next) return endLife();

      const ateFruit = next.x === fruit.x && next.y === fruit.y;
      const newSnake = [next, ...snake.slice(0, ateFruit ? undefined : -1)];

      const playableCells = cols * rows - wall.size;
      const maxLength = Math.max(12, Math.floor(playableCells * 0.5));
      if (newSnake.length >= maxLength) return endLife();

      let newFruit = fruit;
      if (ateFruit) {
        const occupied = new Set([...newSnake.map(key), ...wall]);
        const spot = randomEmptyCell(cols, rows, occupied);
        if (!spot) return endLife();
        newFruit = spot;
      }

      gameRef.current = { cols, rows, snake: newSnake, fruit: newFruit, alive: true };
      setTick((n) => n + 1);
    }, TICK_MS);

    return () => clearInterval(interval);
  }, [dims]);

  const game = gameRef.current;
  const mode = MODES[modeIndexRef.current];

  // Read live design-token colors from the wrapper element, which
  // carries data-mode — that's where the mode-scoped --accent lives
  // (--text inherits from :root). Re-computed each render (the game
  // loop re-renders every tick and on mode advance), so it always
  // reflects the current mode and by then the ref is populated.
  const colors = (() => {
    const el = wrapperRef.current;
    if (!el) return { text: "#888", accent: "#e5e5e5", food: "#e0483f", floor: "#c9c9c4" };
    const styles = getComputedStyle(el);
    return {
      text: styles.getPropertyValue("--text").trim() || "#888",
      accent: styles.getPropertyValue("--accent").trim() || "#e5e5e5",
      food: styles.getPropertyValue("--food").trim() || "#e0483f",
      // Fixed neutral bed color, deliberately NOT theme-linked — like a
      // physical tabletop, it shouldn't invert to black just because
      // the page switched to light mode.
      floor: styles.getPropertyValue("--floor").trim() || "#c9c9c4",
    };
  })();

  if (!dims || !game) {
    return <div ref={wrapperRef} className="snake-3d-wrapper" data-mode={mode} />;
  }

  // Correct foreshortening factors for a camera at (d,d,d) looking at
  // the origin (true isometric, not the 2:1 pixel-art dimetric angle —
  // those use different constants and silently mis-fit on non-square
  // aspect ratios, which is what broke mobile).
  const ISO_WIDTH_FACTOR = 1 / Math.sqrt(2);   // ≈0.7071 — world X/Z -> screen width
  const ISO_HEIGHT_FACTOR = 1 / Math.sqrt(6);  // ≈0.4082 — world X/Z -> screen height
  const ISO_VERTICAL_FACTOR = Math.sqrt(2 / 3); // ≈0.8165 — world Y (cube height) -> screen height

  const camDist = Math.max(dims.cols, dims.rows) * 1.6;

  const diamondWorldWidth = (dims.cols + dims.rows) * ISO_WIDTH_FACTOR;
  const diamondWorldHeight =
    (dims.cols + dims.rows) * ISO_HEIGHT_FACTOR + HEAD_HEIGHT * ISO_VERTICAL_FACTOR * 2;

  const MARGIN = 0.86;
  const zoomForWidth = (dims.widthPx * MARGIN) / diamondWorldWidth;
  const zoomForHeight = (dims.heightPx * MARGIN) / diamondWorldHeight;
  const zoom = Math.min(zoomForWidth, zoomForHeight);

  return (
    <div ref={wrapperRef} className="snake-3d-wrapper" data-mode={mode} data-alive={game.alive}>
      <Canvas
        orthographic
        shadows="percentage"
        camera={{ position: [camDist, camDist, camDist], zoom }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.55} />
        <directionalLight
          position={[camDist * 0.6, camDist, camDist * 0.4]}
          intensity={1.1}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <FloorBed cols={dims.cols} rows={dims.rows} color={colors.floor} />
        {game.snake.map((seg, i) => (
          <Voxel
            key={i}
            cell={seg}
            cols={dims.cols}
            rows={dims.rows}
            height={i === 0 ? HEAD_HEIGHT : BODY_HEIGHT}
            color={colors.accent}
          />
        ))}
        <Voxel
          cell={game.fruit}
          cols={dims.cols}
          rows={dims.rows}
          height={0.35}
          color={colors.food}
        />
        <OrbitControls
          makeDefault
          enableDamping
          dampingFactor={0.08}
          target={[0, 0, 0]}
          minDistance={camDist * 0.2}
          maxDistance={camDist * 8}
          minZoom={zoom * 0.25}
          maxZoom={zoom * 6}
        />
        <ResetView />
      </Canvas>
    </div>
  );
}