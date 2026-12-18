"use client";

import { Compass, Moon, Sun } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const navItems = [
  { label: "Start", id: "landmark-start" },
  { label: "Log", id: "landmark-log" },
  { label: "Expeditions", id: "landmark-expeditions" },
  { label: "Territories", id: "landmark-territories" },
  { label: "Legend", id: "landmark-legend" },
  { label: "Dispatch", id: "landmark-dispatch" },
];

export function Navbar({
  onNavigate,
  nightMode,
  onToggleNightMode,
}: {
  onNavigate: (landmarkId: string) => void;
  nightMode: boolean;
  onToggleNightMode: () => void;
}) {
  return (
    <header className="relative z-50 h-14 shrink-0">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate("landmark-start")}
          className="group inline-flex cursor-pointer items-center gap-2 font-display text-xs font-bold tracking-wider uppercase text-[#f5e9d3] drop-shadow-[0_2px_3px_rgba(0,0,0,0.9)] sm:text-sm"
        >
          <Compass
            className="h-4 w-4 text-amber-bright transition-transform duration-300 group-hover:rotate-45"
            aria-hidden="true"
          />
          <span>{portfolioData.profile.name}</span>
        </button>

        <nav
          aria-label="Map Landmarks"
          className="hidden items-center gap-5 md:flex"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="cursor-pointer font-antique text-sm text-[#e6cf9f] underline-offset-4 drop-shadow-[0_2px_3px_rgba(0,0,0,0.9)] transition-colors hover:text-amber-bright hover:underline focus-visible:text-amber-bright focus-visible:outline-none"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={portfolioData.profile.resumePath}
            download="Suryansh_Seth_Resume.pdf"
            className="amber-seal-btn px-3 py-1 font-display text-[11px] font-bold tracking-wider uppercase"
          >
            Resume.pdf
          </a>

          <button
            type="button"
            onClick={onToggleNightMode}
            aria-label={
              nightMode
                ? "Switch to Day Parchment mode"
                : "Switch to Starry Night mode"
            }
            title={
              nightMode
                ? "Switch to Day Parchment"
                : "Switch to Starry Night (Celestial Chart)"
            }
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#d4a359] bg-[#24150b]/85 text-[#f5b041] shadow-[0_2px_6px_rgba(0,0,0,0.65)] transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-bright"
          >
            {nightMode ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
