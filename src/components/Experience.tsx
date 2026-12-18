"use client";

import { ExternalLink, GitMerge } from "lucide-react";
import { useState } from "react";
import { portfolioData } from "@/data/portfolio";

type RepoFilter = "all" | "stdlib" | "sympy";

export function Experience() {
  const [filter, setFilter] = useState<RepoFilter>("all");
  const item = portfolioData.experience[0];

  const visibleRepos =
    filter === "all"
      ? item.repositories
      : item.repositories.filter((repo) => repo.id === filter);

  return (
    <section
      id="landmark-expeditions"
      className="flex h-full w-[90vw] max-w-[760px] shrink-0 flex-col overflow-y-auto px-4 sm:px-6"
    >
      <div className="my-auto py-1">
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-antique text-sm italic text-orange-deep">
              III. Open-Source Seas · {item.period} · {item.location}
            </p>
            <div className="mt-0.5 flex flex-wrap items-center gap-2.5">
              <h2 className="font-display text-2xl font-bold tracking-wide text-ink sm:text-[1.75rem]">
                {item.role}
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#2c1b0e] bg-[#f2b84b]/80 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#2c1b0e]">
                <GitMerge className="h-3 w-3 text-[#b25210]" aria-hidden="true" />
                {item.prCountLabel}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {item.repositories.map((repo) => (
              <a
                key={repo.id}
                href={repo.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border-b border-dashed border-ink/50 font-mono text-[11px] font-bold text-orange-deep transition-colors hover:text-ink"
              >
                <span>{repo.name} ↗</span>
              </a>
            ))}
          </div>
        </div>

        <p className="max-w-2xl text-xs leading-relaxed text-ink sm:text-[13px]">
          {item.summary}
        </p>

        <div
          role="tablist"
          aria-label="Filter open-source contributions by repository"
          className="mt-3 flex flex-wrap gap-2"
        >
          {(
            [
              { id: "all", label: "All (7 PRs)" },
              { id: "stdlib", label: "stdlib-js/stdlib (6)" },
              { id: "sympy", label: "sympy/sympy (1)" },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`cursor-pointer px-3 py-1 font-mono text-[11px] font-bold ${
                  active ? "amber-seal-btn" : "ribbon-stamp-btn"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
          {visibleRepos.map((repo) => (
            <div
              key={repo.id}
              className={`border-l-2 border-dashed border-ink/45 pl-3.5 ${
                visibleRepos.length === 1 ? "md:col-span-2" : ""
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a
                  href={repo.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-bold text-ink transition-colors hover:text-orange-deep sm:text-sm"
                >
                  {repo.name}
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <span className="font-antique text-xs font-bold italic text-orange-deep">
                  {repo.prSummary}
                </span>
              </div>

              <ul className="mt-1.5 space-y-1 text-xs leading-snug text-ink-muted">
                {repo.highlights.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-deep"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
