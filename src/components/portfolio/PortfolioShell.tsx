"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu } from "lucide-react";
import DungeonView from "./DungeonView";
import MinimalistView from "./MinimalistView";
import ModalOverlay from "./ModalOverlay";
import { PortfolioProvider, usePortfolio } from "./PortfolioContext";
import Sidebar from "./Sidebar";

function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(false);
  const [isFilling, setIsFilling] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setIsVisible(true);
      window.requestAnimationFrame(() => setIsFilling(true));
    });
    const exitTimeout = window.setTimeout(() => {
      setIsExiting(true);
    }, 1500);
    const removeTimeout = window.setTimeout(() => {
      setIsVisible(false);
    }, 2200);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(exitTimeout);
      window.clearTimeout(removeTimeout);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={[
        "fixed inset-0 z-[80] flex items-center justify-center bg-slate-950 text-white transition-transform duration-700 ease-in-out",
        isExiting ? "-translate-y-full" : "translate-y-0",
      ].join(" ")}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative h-28 w-28">
          <div className="absolute inset-0 rounded-full bg-emerald-300/25 blur-2xl" />
          <Image
            src="/sparkle.jpg"
            alt=""
            fill
            sizes="112px"
            priority
            className="relative rounded-2xl object-cover shadow-2xl shadow-emerald-950/60"
          />
        </div>
        <div className="h-1 w-40 overflow-hidden rounded-full bg-white/10">
          <div
            className={[
              "h-full rounded-full bg-emerald-300 transition-[width] duration-[1400ms] ease-out",
              isFilling ? "w-full" : "w-0",
            ].join(" ")}
          />
        </div>
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-emerald-200">
          Loading Portfolio
        </p>
      </div>
    </div>
  );
}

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
      <LoadingScreen />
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
