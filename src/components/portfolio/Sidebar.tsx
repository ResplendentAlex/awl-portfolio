"use client";

import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Monitor,
  PanelLeftClose,
  Sparkles,
  X,
} from "lucide-react";
import { navIcons, profile, sections } from "./portfolioData";
import { usePortfolio } from "./PortfolioContext";

const socialIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Email: Mail,
};

export default function Sidebar({ onClose }: { onClose: () => void }) {
  const { viewMode, toggleViewMode, setViewMode } = usePortfolio();
  const isInteractive = viewMode === "interactive";

  const scrollToSection = (sectionId: string) => {
    setViewMode("minimalist");

    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 0);
  };

  return (
    <aside className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-slate-950/95 p-3 shadow-2xl backdrop-blur md:inset-y-0 md:left-0 md:right-auto md:w-[25%] md:border-r md:border-t-0 md:p-6">
      <div className="flex h-full flex-col gap-5">
        <div className="hidden md:block">
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
              AWL
            </p>
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 transition hover:border-cyan-300/60 hover:bg-cyan-300/10 focus:outline-none focus:ring-2 focus:ring-cyan-300"
              aria-label="Close sidebar"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          </div>
          <h1 className="mt-3 text-2xl font-black leading-tight text-white">
            {profile.name}
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            {profile.title}
          </p>
          <p className="mt-3 flex items-center gap-2 text-sm text-slate-400">
            <MapPin className="h-4 w-4 text-emerald-300" />
            {profile.location}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 md:hidden">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
            Portfolio
          </p>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 transition hover:border-cyan-300/60 hover:bg-cyan-300/10 focus:outline-none focus:ring-2 focus:ring-cyan-300"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="grid grid-cols-4 gap-2 md:grid-cols-1">
          {sections.map((section) => {
            const Icon = navIcons[section.id];

            return (
              <button
                key={section.id}
                type="button"
                onClick={() => scrollToSection(section.id)}
                className="group flex min-h-14 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-bold text-slate-100 transition hover:border-cyan-300/60 hover:bg-cyan-300/10 focus:outline-none focus:ring-2 focus:ring-cyan-300 md:justify-start md:text-sm"
              >
                <Icon className="h-4 w-4 text-cyan-300" />
                <span>{section.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="hidden grid-cols-3 gap-2 md:grid">
          {profile.links.map((link) => {
            const Icon = socialIcons[link.label as keyof typeof socialIcons];

            return (
              <a
                key={link.label}
                href={link.href}
                className="flex h-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 transition hover:border-emerald-300/60 hover:bg-emerald-300/10"
                aria-label={link.label}
              >
                <Icon className="h-5 w-5" />
              </a>
            );
          })}
        </div>

        <button
          type="button"
          onClick={toggleViewMode}
          className="flex min-h-14 items-center justify-center gap-2 rounded-lg bg-emerald-300 px-4 py-3 text-sm font-black text-slate-950 shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-100 md:mt-auto"
        >
          {isInteractive ? (
            <Monitor className="h-5 w-5" />
          ) : (
            <Sparkles className="h-5 w-5" />
          )}
          <span>{isInteractive ? "Simple View" : "Play Dungeon"}</span>
        </button>
      </div>
    </aside>
  );
}
