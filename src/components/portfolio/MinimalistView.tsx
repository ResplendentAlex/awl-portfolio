"use client";

import { useEffect, useState } from "react";
import {
  heroRoles,
  sections,
  skillGroups,
  type PortfolioEntry,
} from "./portfolioData";

function EntryCards({ entries }: { entries: PortfolioEntry[] }) {
  return (
    <div className="mt-6 space-y-4">
      {entries.map((entry) => (
        <article
          key={entry.name}
          className="rounded-lg border border-white/10 bg-white/[0.04] p-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h4 className="text-lg font-black text-white">{entry.name}</h4>
              <p className="mt-1 text-sm font-bold text-cyan-300">
                {entry.meta}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 sm:justify-end">
              {entry.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-emerald-300/10 px-2.5 py-1 text-xs font-bold text-emerald-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-4 text-sm leading-7 text-slate-300">
            {entry.summary}
          </p>
          <ul className="mt-4 space-y-2">
            {entry.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex gap-3 text-sm leading-7 text-slate-300"
              >
                <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

function RoleCycler() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (heroRoles.length === 0) return;

    const currentRole = heroRoles[roleIndex] ?? "";
    const isComplete = displayedRole === currentRole;
    const isEmpty = displayedRole.length === 0;

    const timeout = window.setTimeout(
      () => {
        if (!isDeleting && isComplete) {
          setIsDeleting(true);
          return;
        }

        if (isDeleting && isEmpty) {
          setIsDeleting(false);
          setRoleIndex((current) => (current + 1) % heroRoles.length);
          return;
        }

        if (isDeleting) {
          setDisplayedRole((current) => current.slice(0, -1));
          return;
        }

        setDisplayedRole(currentRole.slice(0, displayedRole.length + 1));
      },
      !isDeleting && isComplete ? 1200 : isDeleting ? 45 : 80,
    );

    return () => window.clearTimeout(timeout);
  }, [displayedRole, isDeleting, roleIndex]);

  if (heroRoles.length === 0) return null;

  return (
    <span className="inline-flex items-baseline justify-start text-left text-emerald-300">
      <span>{displayedRole}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[0.9em] w-[0.08em] animate-pulse bg-emerald-300 align-[-0.05em]"
      />
    </span>
  );
}

export default function MinimalistView() {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-5 py-10 md:px-10 lg:px-14">
      <section className="flex min-h-[82vh] flex-col items-center justify-center text-center">
        <h2 className="mx-auto mt-5 max-w-4xl text-balance text-4xl font-black leading-tight text-white md:text-6xl">
          Hi, I&apos;m Alex.
          <span className="block"><RoleCycler /></span>
        </h2>
      </section>

      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="scroll-mt-8 border-t border-white/10 py-10"
        >
          <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300 align-middle">
                {section.kicker}
              </p>
              <h3 className="mt-3 text-3xl font-black leading-tight text-white">
                {section.title}
              </h3>
            </div>

            <div className="rounded-lg border border-white/10 bg-slate-950/70 p-6 text-left shadow-2xl shadow-black/20">
              <p className="text-base leading-8 text-slate-200">
                {section.description}
              </p>
              <ul className="mt-6 space-y-4">
                {section.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="border-l-2 border-emerald-300/70 pl-4 text-sm leading-7 text-slate-300"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
              {section.entries ? <EntryCards entries={section.entries} /> : null}
            </div>
          </div>
        </section>
      ))}

      <section className="border-t border-white/10 py-10">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-300">
          Toolkit Snapshot
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <div
                key={group.title}
                className="rounded-lg border border-white/10 bg-white/5 p-5 text-left"
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-cyan-300" />
                  <h4 className="font-black text-white">{group.title}</h4>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-slate-900 px-3 py-2 text-xs font-bold text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
