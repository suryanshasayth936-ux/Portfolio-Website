"use client";

import { type RefObject, useEffect, useRef, useState } from "react";
import { AdventurerSprite } from "./AdventurerSprite";

interface AdventurerSpec {
  id: string;
  name: string;
  sheetUrl: string;
  offsetPx: number;
  sizePx: number;
  stridePhase: number;
  emitsLight?: boolean;
  emitsSparkles?: boolean;
}

const ADVENTURERS: AdventurerSpec[] = [
  {
    id: "wayfarer",
    name: "Cartographer Explorer",
    sheetUrl: "/assets/adventurer-walk-sheet.png",
    offsetPx: 0,
    sizePx: 106,
    stridePhase: 0,
  },
  {
    id: "mage",
    name: "Arcane Mage",
    sheetUrl: "/assets/adventurer-3-mage.png",
    offsetPx: -92,
    sizePx: 106,
    stridePhase: 1,
    emitsLight: true,
    emitsSparkles: true,
  },
  {
    id: "navigator",
    name: "Lantern Navigator",
    sheetUrl: "/assets/adventurer-2-walk.png",
    offsetPx: -182,
    sizePx: 100,
    stridePhase: 2,
    emitsLight: true,
  },
];

interface SparkleParticle {
  id: number;
  x: number;
  y: number;
}

function getJourneyCallout(progress: number, name: string): string {
  if (progress < 0.16) return `${name}: Departing Starting Camp.`;
  if (progress < 0.34) return `${name}: Reading The Explorer's Log.`;
  if (progress < 0.54) return `${name}: Sailing Open-Source Seas!`;
  if (progress < 0.74) return `${name}: Surveying Charted Territories.`;
  if (progress < 0.9) return `${name}: Checking the Map Legend.`;
  return `${name}: Sealing the final Dispatch!`;
}

function buildHorizontalTrailPath(width: number): string {
  const startX = 110;
  const endX = Math.max(startX + 400, width - 130);
  const span = endX - startX;
  const waves = 7;
  const stepX = span / waves;
  const midY = 64;

  let d = `M ${startX} ${midY}`;
  for (let i = 0; i < waves; i++) {
    const x0 = startX + i * stepX;
    const x1 = x0 + stepX;
    const peakY = i % 2 === 0 ? 34 : 94;
    const cx1 = x0 + stepX * 0.42;
    const cx2 = x0 + stepX * 0.58;
    d += ` C ${cx1.toFixed(1)} ${peakY}, ${cx2.toFixed(1)} ${peakY}, ${x1.toFixed(1)} ${midY}`;
  }
  return d;
}

export function HorizontalAdventurerTrail({
  scrollRef,
  mapWidth,
  nightMode,
}: {
  scrollRef: RefObject<HTMLDivElement | null>;
  mapWidth: number;
  nightMode: boolean;
}) {
  const pathRef = useRef<SVGPathElement>(null);
  const walkerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mageCoordsRef = useRef<{ x: number; y: number }>({ x: 120, y: 64 });
  const [frame, setFrame] = useState(0);
  const [facingLeft, setFacingLeft] = useState(false);
  const [sparkles, setSparkles] = useState<SparkleParticle[]>([]);
  const [tip, setTip] = useState<{ id: string; text: string } | null>(null);
  const progressRef = useRef(0);

  const pathD = buildHorizontalTrailPath(mapWidth);

  useEffect(() => {
    const scroller = scrollRef.current;
    const pathEl = pathRef.current;
    if (!scroller || !pathEl) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let idleTimer: ReturnType<typeof setTimeout> | null = null;
    let lastScrollLeft = scroller.scrollLeft;
    let smoothProgress = 0;
    let strideDist = 0;
    let currentFrame = 0;
    let sparkleTick = 0;
    let nextSparkleId = 1;

    const getProgress = () => {
      const maxScroll = Math.max(1, scroller.scrollWidth - scroller.clientWidth);
      return Math.min(1, Math.max(0, scroller.scrollLeft / maxScroll));
    };

    smoothProgress = getProgress();
    progressRef.current = smoothProgress;

    const placeAdventurers = (progress: number) => {
      const totalLen = pathEl.getTotalLength();
      const baseLen = 230 + progress * Math.max(0, totalLen - 300);

      for (let i = 0; i < ADVENTURERS.length; i++) {
        const el = walkerRefs.current[i];
        if (!el) continue;
        const spec = ADVENTURERS[i];
        const dist = Math.max(
          20,
          Math.min(totalLen - 20, baseLen + spec.offsetPx)
        );
        const pt = pathEl.getPointAtLength(dist);
        const half = spec.sizePx / 2;
        const feetOffset = spec.sizePx - 8;
        el.style.transform = `translate3d(${(pt.x - half).toFixed(1)}px, ${(pt.y - feetOffset).toFixed(1)}px, 0)`;

        if (spec.emitsSparkles) {
          mageCoordsRef.current = { x: pt.x, y: pt.y - 46 };
        }
      }
    };

    placeAdventurers(smoothProgress);

    if (mediaQuery.matches) {
      return;
    }

    const onScroll = () => {
      const sl = scroller.scrollLeft;
      const delta = sl - lastScrollLeft;

      if (delta < -1.2) {
        setFacingLeft(true);
      } else if (delta > 1.2) {
        setFacingLeft(false);
      }

      strideDist += Math.abs(delta);
      const nextWalkFrame = 1 + (Math.floor(strideDist / 26) % 3);
      if (nextWalkFrame !== currentFrame) {
        currentFrame = nextWalkFrame;
        setFrame(nextWalkFrame);
      }

      // Emit subtle floating golden dust sparkles from the magician's staff while moving
      sparkleTick += Math.abs(delta);
      if (sparkleTick >= 38) {
        sparkleTick = 0;
        const { x, y } = mageCoordsRef.current;
        const staffX = x + (delta < 0 ? -24 : 24) + (Math.random() - 0.5) * 10;
        const staffY = y + (Math.random() - 0.5) * 10;
        const newId = nextSparkleId++;
        setSparkles((prev) => [...prev.slice(-4), { id: newId, x: staffX, y: staffY }]);
      }

      lastScrollLeft = sl;

      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        currentFrame = 0;
        setFrame(0);
        setSparkles([]);
      }, 170);
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });

    const tick = () => {
      const target = getProgress();
      smoothProgress += (target - smoothProgress) * 0.14;
      progressRef.current = smoothProgress;
      placeAdventurers(smoothProgress);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (idleTimer) clearTimeout(idleTimer);
      scroller.removeEventListener("scroll", onScroll);
    };
  }, [scrollRef, pathD]);

  return (
    <div
      aria-label="Horizontal explorer trail"
      className="pointer-events-none absolute right-0 bottom-3 left-0 z-20 h-[122px]"
    >
      <svg
        width={mapWidth}
        height="122"
        viewBox={`0 0 ${mapWidth} 122`}
        fill="none"
        className="block h-full w-full overflow-visible"
      >
        <path
          ref={pathRef}
          d={pathD}
          stroke={nightMode ? "#D4A359" : "#4A2E1B"}
          strokeWidth="2.6"
          strokeDasharray="10 8"
          strokeLinecap="round"
          strokeOpacity={nightMode ? "0.62" : "0.72"}
        />
      </svg>

      {/* Subtle Golden Staff Dust / Sparkle Particles */}
      {sparkles.map((sp) => (
        <span
          key={sp.id}
          aria-hidden="true"
          style={{ left: `${sp.x}px`, top: `${sp.y}px` }}
          className="mage-sparkle pointer-events-none absolute h-2 w-2 rounded-full bg-[#F5B041] shadow-[0_0_8px_#F5B041]"
        />
      ))}

      {ADVENTURERS.map((adv, idx) => {
        const isTipOpen = tip?.id === adv.id;
        const walkerFrame =
          frame === 0 ? 0 : ((frame - 1 + adv.stridePhase) % 3) + 1;

        return (
          <div
            key={adv.id}
            ref={(el) => {
              walkerRefs.current[idx] = el;
            }}
            className="pointer-events-none absolute top-0 left-0"
          >
            {/* Warm Flickering Lantern & Staff Aura in Starry Night Mode */}
            {nightMode && adv.emitsLight && (
              <div
                aria-hidden="true"
                className="night-lantern-aura pointer-events-none absolute top-1/2 left-1/2 -z-10 h-44 w-44 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(245, 176, 65, 0.30) 0%, rgba(217, 119, 36, 0.14) 44%, transparent 72%)",
                }}
              />
            )}

            <button
              type="button"
              onClick={() =>
                setTip((prev) =>
                  prev?.id === adv.id
                    ? null
                    : {
                        id: adv.id,
                        text: getJourneyCallout(progressRef.current, adv.name),
                      }
                )
              }
              aria-label={`Inspect ${adv.name}`}
              title={adv.name}
              className="pointer-events-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-bright"
            >
              <AdventurerSprite
                sheetUrl={adv.sheetUrl}
                frame={walkerFrame}
                facingLeft={facingLeft}
                sizePx={adv.sizePx}
                altLabel={adv.name}
              />
            </button>

            {isTipOpen && tip && (
              <div className="pointer-events-auto absolute -top-10 left-12 z-30 w-56 rounded-xs border-2 border-scrap-border bg-scrap-bg px-2.5 py-1.5 font-antique text-xs text-ink shadow-[2px_3px_0px_#120804]">
                {tip.text}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
