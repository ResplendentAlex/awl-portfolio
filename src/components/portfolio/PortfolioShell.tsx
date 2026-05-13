"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import DungeonView from "./DungeonView";
import MinimalistView from "./MinimalistView";
import ModalOverlay from "./ModalOverlay";
import { PortfolioProvider, usePortfolio } from "./PortfolioContext";
import Sidebar from "./Sidebar";

function PortfolioExperience() {
  const { viewMode } = usePortfolio();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-slate-950/80 text-slate-50">
      {isSidebarOpen ? (
        <Sidebar onClose={() => setIsSidebarOpen(false)} />
      ) : (
        <button
          type="button"
          onClick={() => setIsSidebarOpen(true)}
          className="fixed bottom-4 left-4 z-40 flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-slate-950/90 text-white shadow-2xl backdrop-blur transition hover:border-cyan-300/60 hover:bg-cyan-300/10 focus:outline-none focus:ring-2 focus:ring-cyan-300 md:bottom-auto md:top-4"
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>
      )}
      <main
        className={[
          "min-h-screen transition-[margin,padding] duration-300",
          isSidebarOpen ? "pb-28 md:ml-[25%] md:pb-0" : "pb-0 md:ml-0",
        ].join(" ")}
      >
        {viewMode === "interactive" ? <DungeonView /> : <MinimalistView />}
      </main>
      <ModalOverlay />
    </div>
  );
}

export default function PortfolioShell() {
  return (
    <PortfolioProvider>
      <PortfolioExperience />
    </PortfolioProvider>
  );
}
