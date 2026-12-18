"use client";

import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { type RefObject } from "react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { CompassSunHub } from "./CompassSunHub";

export function Hero({
  scrollRef,
  onNavigate,
  nightMode,
}: {
  scrollRef: RefObject<HTMLDivElement | null>;
  onNavigate: (id: string) => void;
  nightMode: boolean;
}) {
  const { profile } = portfolioData;

  return (
    <section
      id="landmark-start"
      className="relative z-30 flex h-full w-[90vw] max-w-[790px] shrink-0 flex-col overflow-visible px-4 sm:px-6"
    >
      <div className="my-auto py-1">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-8">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 border-b-2 border-orange-deep pb-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-orange-deep">
                <span className="h-2 w-2 rounded-full border border-[#2c1b0e] bg-amber-bright" />
                {profile.availability}
              </span>
              <span className="inline-flex items-center gap-1 font-antique text-xs italic text-ink-muted">
                <MapPin className="h-3.5 w-3.5 text-orange-deep" aria-hidden="true" />
                {profile.location}
              </span>
            </div>

            <p className="font-antique text-sm italic tracking-wide text-orange-deep sm:text-base">
              I. Starting Camp · {profile.roleLabel}
            </p>

            <h1 className="mt-1 font-display text-3xl font-bold tracking-wide text-ink sm:text-4xl lg:text-[2.75rem]">
              {profile.name}
            </h1>

            <div
              aria-hidden="true"
              className="my-2.5 h-px w-44 border-b-2 border-dashed border-ink/45"
            />

            <p className="max-w-lg font-antique text-base leading-snug text-ink-muted sm:text-lg">
              {profile.headline}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate("landmark-territories")}
                className="amber-seal-btn inline-flex cursor-pointer items-center gap-2 px-4 py-2 font-display text-xs font-bold tracking-wider uppercase"
              >
                Charted Territories
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("landmark-dispatch")}
                className="wax-seal-btn inline-flex cursor-pointer items-center gap-2 rounded-xs px-4 py-2 font-display text-xs font-bold tracking-wider uppercase"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Send Dispatch
              </button>

              <a
                href={profile.resumePath}
                download="Suryansh_Seth_Resume.pdf"
                className="inline-flex items-center gap-1.5 border-b-2 border-ink/60 px-1 py-1 font-display text-xs font-bold uppercase text-ink transition-colors hover:border-orange-deep hover:text-orange-deep"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Resume.pdf
              </a>
            </div>

            <div className="mt-3.5 flex flex-wrap items-center gap-5 text-xs font-medium text-ink-muted">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-orange-deep"
              >
                <GitHubIcon className="h-4 w-4 text-ink" />
                <span>GitHub ↗</span>
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-orange-deep"
              >
                <LinkedInIcon className="h-4 w-4 text-ink" />
                <span>LinkedIn ↗</span>
              </a>
            </div>
          </div>

          <div className="hidden shrink-0 sm:block">
            <CompassSunHub
              scrollRef={scrollRef}
              onNavigate={onNavigate}
              nightMode={nightMode}
            />
          </div>
        </div>

        <p className="mt-4 font-antique text-xs italic text-ink-faint">
          Scroll wheel, swipe, or drag the parchment to journey eastward →
        </p>
      </div>
    </section>
  );
}
