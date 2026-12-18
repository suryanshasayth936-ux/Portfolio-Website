"use client";

import { Compass, Navigation } from "lucide-react";
import { type RefObject, useEffect, useRef, useState } from "react";

const LANDMARKS = [
  { label: "Starting Camp", id: "landmark-start" },
  { label: "Explorer's Log", id: "landmark-log" },
  { label: "Open-Source Seas", id: "landmark-expeditions" },
  { label: "Charted Territories", id: "landmark-territories" },
  { label: "Map Legend & Seals", id: "landmark-legend" },
  { label: "Send a Dispatch", id: "landmark-dispatch" },
];

export function CompassSunHub({
  scrollRef,
  onNavigate,
  nightMode,
}: {
  scrollRef: RefObject<HTMLDivElement | null>;
  onNavigate: (id: string) => void;
  nightMode: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ringRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    let rafId = 0;
    let currentDeg = 0;

    const tick = () => {
      const maxScroll = Math.max(1, scroller.scrollWidth - scroller.clientWidth);
      const progress = Math.min(1, Math.max(0, scroller.scrollLeft / maxScroll));
      const targetDeg = progress * 360;
      currentDeg += (targetDeg - currentDeg) * 0.1;

      if (ringRef.current) {
        ringRef.current.style.transform = `rotate(${currentDeg.toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [scrollRef]);

  const ticks = Array.from({ length: 24 }, (_, i) => {
    const angle = (i * 15 * Math.PI) / 180;
    const r1 = i % 6 === 0 ? 96 : 102;
    const r2 = 110;
    return {
      x1: Number((120 + r1 * Math.cos(angle)).toFixed(2)),
      y1: Number((120 + r1 * Math.sin(angle)).toFixed(2)),
      x2: Number((120 + r2 * Math.cos(angle)).toFixed(2)),
      y2: Number((120 + r2 * Math.sin(angle)).toFixed(2)),
      major: i % 6 === 0,
    };
  });

  const ringStroke = nightMode ? "#D4A359" : "#3A2618";
  const subStroke = nightMode ? "#F5B041" : "#5A3D24";

  return (
    <div className="relative flex flex-col items-center">
      <div className="relative flex h-[210px] w-[210px] items-center justify-center sm:h-[230px] sm:w-[230px]">
        {/* Weathered Rotating Ink / Gold Astrolabe Ring & Ticks */}
        <svg
          ref={ringRef}
          viewBox="0 0 240 240"
          fill="none"
          aria-hidden="true"
          style={{ filter: "url(#ink-rough)" }}
          className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
        >
          <circle
            cx="120"
            cy="120"
            r="110"
            stroke={ringStroke}
            strokeWidth="1.6"
            strokeDasharray="7 4"
            strokeOpacity="0.78"
          />
          <circle
            cx="120"
            cy="120"
            r="94"
            stroke={subStroke}
            strokeWidth="1"
            strokeOpacity="0.65"
          />
          {ticks.map((t, idx) => (
            <line
              key={idx}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.major ? ringStroke : subStroke}
              strokeWidth={t.major ? "2" : "1"}
              strokeOpacity={t.major ? "0.95" : "0.6"}
            />
          ))}
          <text
            x="120"
            y="18"
            textAnchor="middle"
            fill={ringStroke}
            fontSize="11"
            fontWeight="700"
            fontFamily="Cinzel, Georgia, serif"
          >
            N
          </text>
          <text
            x="224"
            y="124"
            textAnchor="middle"
            fill={subStroke}
            fontSize="10"
            fontWeight="700"
            fontFamily="Cinzel, Georgia, serif"
          >
            E
          </text>
          <text
            x="120"
            y="230"
            textAnchor="middle"
            fill={subStroke}
            fontSize="10"
            fontWeight="700"
            fontFamily="Cinzel, Georgia, serif"
          >
            S
          </text>
          <text
            x="16"
            y="124"
            textAnchor="middle"
            fill={subStroke}
            fontSize="10"
            fontWeight="700"
            fontFamily="Cinzel, Georgia, serif"
          >
            W
          </text>
        </svg>

        {/* Warm Amber-Yellow to Burnt-Orange Sun / Harvest Moon Astrolabe Hub */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Open map landmark compass index"
          className="weathered-sun-circle group relative z-10 flex h-32 w-32 cursor-pointer flex-col items-center justify-center rounded-full border-2 border-[#2c1b0e] text-center transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-bright sm:h-34 sm:w-34"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-[#2c1b0e]/65"
          />
          <Compass
            className="h-6 w-6 text-[#2c1b0e] transition-transform duration-300 group-hover:rotate-45"
            aria-hidden="true"
          />
          <span className="mt-1 font-display text-[11px] font-bold tracking-wider uppercase text-[#2c1b0e]">
            {open ? "Close Map" : nightMode ? "Night Chart" : "Chart Index"}
          </span>
          <span className="font-antique text-[11px] italic text-[#3b2212]">
            28°N · 77°E
          </span>
        </button>
      </div>

      {/* Quick-Jump Landmark Index */}
      {open && (
        <div
          data-vertical-scroll="true"
          onWheel={(e) => e.stopPropagation()}
          className="parchment-scroll atlas-transition absolute top-full left-1/2 z-50 mt-1.5 max-h-[260px] min-w-[254px] -translate-x-1/2 overflow-y-auto rounded-xs border-2 border-scrap-border bg-scrap-bg py-2 shadow-[4px_8px_22px_rgba(12,7,3,0.55)]"
        >
          <p className="mx-3 mb-1.5 flex items-center gap-1.5 border-b border-dashed border-ink-faint pb-1 font-display text-[11px] font-bold whitespace-nowrap uppercase text-ink">
            <Navigation className="h-3 w-3 shrink-0 text-orange-deep" aria-hidden="true" />
            Pan to Landmark
          </p>
          <ul className="space-y-0.5">
            {LANDMARKS.map((lm, i) => (
              <li key={lm.id}>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onNavigate(lm.id);
                  }}
                  className="flex w-full cursor-pointer items-center gap-2.5 px-3 py-1.5 text-left text-xs font-medium whitespace-nowrap text-ink transition-colors hover:bg-[#e5a93c]/30"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full border border-[#2c1b0e] bg-[#f2b84b]" />
                  <span className="font-mono text-[10px] text-ink-muted">
                    0{i + 1}
                  </span>
                  <span>{lm.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
