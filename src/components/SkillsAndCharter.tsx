import {
  Anchor,
  Award,
  Compass,
  Feather,
  GraduationCap,
  Layers,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { TornScrap } from "./TornScrap";

const LEGEND_ICONS = [Feather, Compass, Anchor, Sparkles, Layers];

export function SkillsAndCharter() {
  const { skills, education, certifications } = portfolioData;

  return (
    <section
      id="landmark-legend"
      className="flex h-full shrink-0 flex-col overflow-y-auto px-4 sm:px-6"
    >
      <div className="my-auto flex flex-col items-start gap-7 py-1 lg:flex-row lg:items-center lg:gap-10">
        {/* Compact 2-Column Map Legend Printed Directly on Map */}
        <div className="w-[88vw] max-w-[520px] shrink-0">
          <p className="font-antique text-sm italic text-orange-deep">
            V. Cartographer&apos;s Key · Instruments &amp; Craft
          </p>
          <h2 className="font-display text-2xl font-bold tracking-wide text-ink sm:text-[1.75rem]">
            Map Legend
          </h2>

          <div className="mt-2.5 grid grid-cols-1 gap-x-5 gap-y-2.5 border-t-2 border-b-2 border-ink/55 py-3 sm:grid-cols-2">
            {skills.map((group, idx) => {
              const Icon = LEGEND_ICONS[idx % LEGEND_ICONS.length];
              const isLastOdd = idx === skills.length - 1;
              return (
                <div
                  key={group.id}
                  className={isLastOdd ? "sm:col-span-2" : ""}
                >
                  <div className="flex items-center gap-1.5 font-display text-[11px] font-bold uppercase text-ink">
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 text-orange-deep"
                      aria-hidden="true"
                    />
                    <span>{group.category}</span>
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] leading-snug text-ink-muted">
                    {group.items.join(" · ")}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Wider, Shorter Torn Parchment Note: Academy Charter & 3-Column Seals */}
        <div className="w-[90vw] max-w-[620px] shrink-0 pt-2">
          <TornScrap variant="c" withPin className="p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-ink/40 pb-1.5">
              <div className="flex items-center gap-2">
                <GraduationCap
                  className="h-4 w-4 text-orange-deep"
                  aria-hidden="true"
                />
                <span className="font-display text-xs font-bold tracking-wider uppercase text-ink">
                  Academy Charter &amp; Seals
                </span>
              </div>
              <span className="font-mono text-[10px] font-bold text-orange-deep">
                {education.graduation}
              </span>
            </div>

            <div className="mt-2">
              <h3 className="font-display text-xs font-bold leading-snug text-ink sm:text-sm">
                {education.degree}
              </h3>
              <p className="mt-0.5 font-antique text-xs italic text-ink-muted">
                {education.institution}
              </p>
            </div>

            <ul className="mt-2.5 grid grid-cols-1 gap-3 border-t border-dashed border-ink/35 pt-2.5 sm:grid-cols-3">
              {certifications.map((cert) => (
                <li key={cert.id} className="text-[11px] leading-snug text-ink">
                  <div className="flex items-start gap-1.5 font-bold">
                    <Award
                      className="mt-0.5 h-3 w-3 shrink-0 text-orange-deep"
                      aria-hidden="true"
                    />
                    <span>{cert.title}</span>
                  </div>
                  <p className="mt-0.5 pl-4.5 text-[10px] text-ink-muted">
                    {cert.badge} ({cert.year}) — {cert.description}
                  </p>
                </li>
              ))}
            </ul>
          </TornScrap>
        </div>
      </div>
    </section>
  );
}
