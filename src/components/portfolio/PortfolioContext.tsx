"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { PortfolioSectionId, ViewMode } from "./portfolioData";

type PlayerCoords = {
  x: number;
  y: number;
};

type PortfolioContextValue = {
  viewMode: ViewMode;
  setViewMode: (viewMode: ViewMode) => void;
  activeSection: PortfolioSectionId | null;
  setActiveSection: (section: PortfolioSectionId | null) => void;
  playerCoords: PlayerCoords;
  setPlayerCoords: (coords: PlayerCoords) => void;
  toggleViewMode: () => void;
};

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [viewMode, setViewMode] = useState<ViewMode>("minimalist");
  const [activeSection, setActiveSection] =
    useState<PortfolioSectionId | null>(null);
  const [playerCoords, setPlayerCoords] = useState<PlayerCoords>({
    x: 2,
    y: 2,
  });

  const value = useMemo(
    () => ({
      viewMode,
      setViewMode,
      activeSection,
      setActiveSection,
      playerCoords,
      setPlayerCoords,
      toggleViewMode: () =>
        setViewMode((current) =>
          current === "interactive" ? "minimalist" : "interactive",
        ),
    }),
    [activeSection, playerCoords, viewMode],
  );

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);

  if (!context) {
    throw new Error("usePortfolio must be used within PortfolioProvider");
  }

  return context;
}
