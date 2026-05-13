"use client";

import { useEffect, useMemo } from "react";
import { DoorOpen, Keyboard, UserRound } from "lucide-react";
import type { PortfolioSectionId } from "./portfolioData";
import { sections } from "./portfolioData";
import { usePortfolio } from "./PortfolioContext";

const GRID_SIZE = 20;
const START = { x: 2, y: 2 };

const interactables: Array<{
  x: number;
  y: number;
  section: PortfolioSectionId;
}> = [
  { x: 5, y: 4, section: "about" },
  { x: 15, y: 5, section: "skills" },
  { x: 5, y: 15, section: "projects" },
  { x: 15, y: 15, section: "experience" },
];

const wallCoords = [
  ...Array.from({ length: GRID_SIZE }, (_, index) => ({ x: index, y: 0 })),
  ...Array.from({ length: GRID_SIZE }, (_, index) => ({
    x: index,
    y: GRID_SIZE - 1,
  })),
  ...Array.from({ length: GRID_SIZE }, (_, index) => ({ x: 0, y: index })),
  ...Array.from({ length: GRID_SIZE }, (_, index) => ({
    x: GRID_SIZE - 1,
    y: index,
  })),
  ...Array.from({ length: 12 }, (_, index) => ({ x: index + 4, y: 8 })),
  ...Array.from({ length: 9 }, (_, index) => ({ x: 10, y: index + 10 })),
  { x: 4, y: 9 },
  { x: 10, y: 8 },
  { x: 15, y: 8 },
  { x: 10, y: 13 },
  { x: 10, y: 16 },
].filter(({ x, y }) => !(x === START.x && y === START.y));

const coordKey = (x: number, y: number) => `${x},${y}`;
const wallSet = new Set(wallCoords.map(({ x, y }) => coordKey(x, y)));

const isAdjacent = (
  first: { x: number; y: number },
  second: { x: number; y: number },
) => Math.abs(first.x - second.x) + Math.abs(first.y - second.y) === 1;

export default function DungeonView() {
  const { playerCoords, setPlayerCoords, setActiveSection } = usePortfolio();

  const nearbyInteractable = useMemo(
    () =>
      interactables.find((interactable) =>
        isAdjacent(playerCoords, interactable),
      ),
    [playerCoords],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const keyMoves: Record<string, { x: number; y: number }> = {
        ArrowUp: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
      };

      if (event.key === "e" || event.key === "E") {
        if (nearbyInteractable) {
          event.preventDefault();
          setActiveSection(nearbyInteractable.section);
        }
        return;
      }

      const move = keyMoves[event.key];
      if (!move) return;

      event.preventDefault();
      const next = {
        x: playerCoords.x + move.x,
        y: playerCoords.y + move.y,
      };

      if (
        next.x < 0 ||
        next.x >= GRID_SIZE ||
        next.y < 0 ||
        next.y >= GRID_SIZE ||
        wallSet.has(coordKey(next.x, next.y))
      ) {
        return;
      }

      setPlayerCoords(next);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nearbyInteractable, playerCoords, setActiveSection, setPlayerCoords]);

  const cells = Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, index) => {
    const x = index % GRID_SIZE;
    const y = Math.floor(index / GRID_SIZE);
    const isWall = wallSet.has(coordKey(x, y));
    const interactable = interactables.find(
      (candidate) => candidate.x === x && candidate.y === y,
    );
    const hasPlayer = playerCoords.x === x && playerCoords.y === y;
    const section = interactable
      ? sections.find((item) => item.id === interactable.section)
      : null;
    const isNearbyInteractable =
      Boolean(interactable) && nearbyInteractable === interactable;

    return (
      <div
        key={coordKey(x, y)}
        className={[
          "relative aspect-square border border-slate-900/60",
          isWall ? "bg-slate-700 shadow-inner" : "bg-slate-950/80",
          interactable
            ? "z-10 border-amber-200/70 bg-amber-300/20 shadow-[0_0_18px_rgba(252,211,77,0.55)]"
            : "",
          isNearbyInteractable
            ? "ring-2 ring-amber-100 shadow-[0_0_28px_rgba(252,211,77,0.85)]"
            : "",
        ].join(" ")}
        aria-label={
          hasPlayer
            ? "Player"
            : section
              ? `${section.label} interactable`
              : isWall
                ? "Wall"
                : "Floor"
        }
      >
        {!isWall && !interactable && (
          <span className="absolute inset-[38%] bg-slate-800/70" />
        )}
        {interactable && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="absolute inset-1 rounded-sm bg-amber-300/20 blur-sm" />
            <DoorOpen className="relative h-[58%] w-[58%] text-amber-100 drop-shadow-[0_0_8px_rgba(252,211,77,0.95)]" />
            <span className="sr-only">{section?.dungeonLabel}</span>
          </div>
        )}
        {hasPlayer && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-[72%] w-[72%] items-center justify-center rounded-sm bg-emerald-300 text-slate-950 shadow-lg shadow-emerald-950/60">
              <UserRound className="h-[68%] w-[68%]" />
            </div>
          </div>
        )}
      </div>
    );
  });

  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center gap-6 px-4 py-8 md:px-10">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="text-left">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-emerald-300">
            Dungeon Mode
          </p>
          <h2 className="mt-2 text-3xl font-black text-white md:text-5xl">
            Explore the portfolio grid.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
            Move with the arrow keys. Stand next to a glowing door and press E
            to open that portfolio section.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
          <Keyboard className="h-5 w-5 text-cyan-300" />
          <span>
            Position {playerCoords.x}, {playerCoords.y}
          </span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_260px] lg:items-start">
        <div
          className="grid w-full overflow-hidden rounded-lg border border-white/10 bg-black/50 shadow-2xl shadow-black/40"
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
          role="grid"
          aria-label="Interactive portfolio dungeon"
        >
          {cells}
        </div>

        <div className="rounded-lg border border-white/10 bg-slate-950/80 p-5 text-left">
          <h3 className="font-black text-white">Dungeon Markers</h3>
          <div className="mt-4 space-y-3">
            {interactables.map((interactable) => {
              const section = sections.find(
                (item) => item.id === interactable.section,
              );

              return (
                <div
                  key={interactable.section}
                  className="flex items-center justify-between gap-3 rounded-md bg-white/5 px-3 py-2 text-sm"
                >
                  <span className="text-slate-200">{section?.dungeonLabel}</span>
                  <span className="font-mono text-xs text-cyan-300">
                    {interactable.x},{interactable.y}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="mt-5 text-sm leading-6 text-slate-400">
            {nearbyInteractable
              ? "Press E to inspect this section."
              : "Find a glowing door to inspect a section."}
          </p>
        </div>
      </div>
    </div>
  );
}
