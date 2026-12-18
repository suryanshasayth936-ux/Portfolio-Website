"use client";

import { ArrowUpRight, Code2, Globe, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { isPlaceholderLink, portfolioData, type ProjectItem } from "@/data/portfolio";
import { TornScrap } from "./TornScrap";

function ProjectActionLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: "github" | "demo";
}) {
  const Icon = icon === "github" ? Code2 : Globe;

  if (isPlaceholderLink(href)) {
    return (
      <span
        title={`Placeholder — update in src/data/portfolio.ts (${href})`}
        className="inline-flex items-center gap-1.5 border-b border-dashed border-ink/50 px-1 py-1 font-mono text-xs text-ink-muted"
      >
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{href}</span>
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        icon === "demo"
          ? "amber-seal-btn inline-flex items-center gap-1.5 px-3 py-1.5 font-display text-xs font-bold uppercase"
          : "wax-seal-btn inline-flex items-center gap-1.5 rounded-xs px-3 py-1.5 font-display text-xs font-bold uppercase"
      }
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{label}</span>
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  );
}

const PIN_OFFSETS = ["md:mt-0", "md:mt-3", "md:mt-0", "md:mt-3"];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedProject]);

  return (
    <section
      id="landmark-territories"
      className="flex h-full w-[92vw] max-w-[880px] shrink-0 flex-col overflow-y-auto px-4 sm:px-6"
    >
      <div className="my-auto py-1">
        <div className="mb-3.5">
          <p className="font-antique text-sm italic text-orange-deep">
            IV. Charted Territories · Click any amber pin to unroll its scroll
          </p>
          <h2 className="font-display text-2xl font-bold tracking-wide text-ink sm:text-[1.75rem]">
            Technical Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
        {portfolioData.projects.map((project, index) => {
          const isCompleted = project.status === "Completed";
          return (
            <div
              key={project.id}
              className={`relative flex flex-col items-start ${PIN_OFFSETS[index] ?? ""}`}
            >
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Open parchment scroll for ${project.title}`}
                  className="weathered-sun-circle group relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[#2c1b0e] font-display text-sm font-bold text-[#2c1b0e] transition-transform duration-150 hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-bright"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1 rounded-full border border-dashed border-[#2c1b0e]/60"
                  />
                  0{index + 1}
                </button>

                <div className="min-w-0">
                  <span
                    className={`font-mono text-[10px] font-bold uppercase ${
                      isCompleted ? "text-moss" : "text-orange-deep"
                    }`}
                  >
                    {project.status} · {project.year}
                  </span>
                  <h3 className="font-display text-sm font-bold leading-snug text-ink sm:text-base">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="cursor-pointer text-left transition-colors hover:text-orange-deep"
                    >
                      {project.title}
                    </button>
                  </h3>
                </div>
              </div>

              <p className="mt-2 pl-14 text-xs leading-snug text-ink-muted">
                {project.description}
              </p>

              <div className="mt-2 flex flex-wrap gap-1.5 pl-14">
                {project.techStack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="border-b border-dashed border-ink/40 font-mono text-[10px] text-ink"
                  >
                    {tech}
                  </span>
                ))}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="cursor-pointer font-antique text-xs font-bold italic text-orange-deep underline underline-offset-2 hover:text-ink"
                >
                  Unroll scroll →
                </button>
                {!isPlaceholderLink(project.liveDemoUrl) && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-mono text-[11px] font-bold text-moss underline underline-offset-2 hover:text-ink"
                  >
                    <span>Live App</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
      </div>

      {selectedProject &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="scroll-modal-title"
            data-vertical-scroll="true"
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b0704]/72 p-4 backdrop-blur-[2px]"
          >
            <div
              data-modal-scroll="true"
              data-vertical-scroll="true"
              onWheel={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
              className="parchment-scroll max-h-[85vh] w-full max-w-xl overflow-y-auto p-3"
            >
              <TornScrap variant="b" withStain withPin className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4 border-b border-dashed border-ink/40 pb-3">
                  <div>
                    <span className="font-mono text-xs font-bold uppercase text-orange-deep">
                      {selectedProject.status} · {selectedProject.year}
                      {selectedProject.subtitle
                        ? ` · ${selectedProject.subtitle}`
                        : ""}
                    </span>
                    <h3
                      id="scroll-modal-title"
                      className="mt-1 font-display text-xl font-bold text-ink sm:text-2xl"
                    >
                      {selectedProject.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close territory scroll"
                    className="amber-seal-btn inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink sm:text-base">
                  {selectedProject.description}
                </p>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-muted">
                  {selectedProject.highlights.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-2 w-2 shrink-0 rounded-full border border-[#2c1b0e] bg-amber-bright"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {selectedProject.placeholderNote && (
                  <p className="mt-3 font-mono text-xs italic text-orange-deep">
                    Note: {selectedProject.placeholderNote}.
                  </p>
                )}

                <div className="mt-5 flex flex-wrap gap-2 border-t border-dashed border-ink/35 pt-4">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xs border border-ink/45 bg-parchment/70 px-2.5 py-0.5 font-mono text-xs text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <ProjectActionLink
                    href={selectedProject.githubUrl}
                    label="Source Code"
                    icon="github"
                  />
                  <ProjectActionLink
                    href={selectedProject.liveDemoUrl}
                    label="Live Demo"
                    icon="demo"
                  />
                </div>
              </TornScrap>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
