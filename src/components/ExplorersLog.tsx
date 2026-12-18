import { Feather } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { TornScrap } from "./TornScrap";

export function ExplorersLog() {
  const { profile } = portfolioData;

  return (
    <section
      id="landmark-log"
      className="flex h-full w-[86vw] max-w-[630px] shrink-0 flex-col overflow-y-auto px-4 sm:px-6"
    >
      <div className="my-auto py-2">
        <TornScrap variant="a" withStain withPin className="p-5 sm:p-6">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-ink/40 pb-2">
            <span className="inline-flex items-center gap-2 font-display text-sm font-bold tracking-wider uppercase text-ink">
              <Feather className="h-4 w-4 text-orange-deep" aria-hidden="true" />
              II. The Explorer&apos;s Log
            </span>
            <span className="font-antique text-xs italic text-orange-deep">
              Field Note · Entry I
            </span>
          </div>

          <p className="text-sm leading-relaxed text-ink">
            {profile.bio}
          </p>

          <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-dashed border-ink/35 pt-3 sm:grid-cols-3">
            {profile.highlights.map((item) => (
              <div key={item.label} className="pr-2">
                <dt className="font-antique text-xs italic text-ink-muted">
                  {item.label}
                </dt>
                <dd className="mt-0.5 font-display text-lg font-bold text-orange-deep">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </TornScrap>
      </div>
    </section>
  );
}
