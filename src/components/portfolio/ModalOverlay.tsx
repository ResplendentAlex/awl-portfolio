"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import {
  getSection,
  skillGroups,
  type PortfolioEntry,
} from "./portfolioData";
import { usePortfolio } from "./PortfolioContext";

function ModalEntryCards({ entries }: { entries: PortfolioEntry[] }) {
  return (
    <div className="mt-6 space-y-4">
      {entries.map((entry) => (
        <article
          key={entry.name}
          className="rounded-lg border border-slate-200 bg-slate-50 p-4"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-lg font-black text-slate-950">
                {entry.name}
              </h3>
              <p className="mt-1 text-sm font-bold text-cyan-700">
                {entry.meta}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 sm:justify-end">
              {entry.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-cyan-50 px-2.5 py-1 text-xs font-bold text-cyan-800"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-4 text-sm leading-7 text-slate-700">
            {entry.summary}
          </p>
          <ul className="mt-4 space-y-2">
            {entry.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex gap-3 text-sm leading-7 text-slate-700"
              >
                <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-700" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

export default function ModalOverlay() {
  const { activeSection, setActiveSection } = usePortfolio();
  const section = activeSection ? getSection(activeSection) : null;

  useEffect(() => {
    if (!section) return;

    const scrollY = window.scrollY;
    const originalBodyStyle = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
    };

    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";

    return () => {
      document.body.style.overflow = originalBodyStyle.overflow;
      document.body.style.position = originalBodyStyle.position;
      document.body.style.top = originalBodyStyle.top;
      document.body.style.width = originalBodyStyle.width;
      window.scrollTo(0, scrollY);
    };
  }, [section]);

  if (!section) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-modal-title"
      onMouseDown={() => setActiveSection(null)}
    >
      <div
        className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-white/10 bg-white p-6 text-left text-slate-950 shadow-2xl transition md:p-8"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-cyan-700">
              {section.kicker}
            </p>
            <h2
              id="portfolio-modal-title"
              className="mt-3 text-2xl font-black leading-tight text-slate-950 md:text-4xl"
            >
              {section.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setActiveSection(null)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-600"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-6 text-base leading-8 text-slate-700">
          {section.description}
        </p>

        <ul className="mt-6 space-y-4">
          {section.highlights.map((highlight) => (
            <li
              key={highlight}
              className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-700"
            >
              {highlight}
            </li>
          ))}
        </ul>

        {section.entries ? <ModalEntryCards entries={section.entries} /> : null}

        {section.id === "skills" && (
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-lg border border-slate-200 p-4"
              >
                <h3 className="font-black text-slate-950">{group.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {group.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
