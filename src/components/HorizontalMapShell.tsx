"use client";

import { Compass } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Contact } from "./Contact";
import { Experience } from "./Experience";
import { ExplorersLog } from "./ExplorersLog";
import { Hero } from "./Hero";
import { HorizontalAdventurerTrail } from "./HorizontalAdventurerTrail";
import { MapTextureLayer } from "./MapTextureLayer";
import { Navbar } from "./Navbar";
import { ParchmentFilters } from "./ParchmentFilters";
import { Projects } from "./Projects";
import { SkillsAndCharter } from "./SkillsAndCharter";
import { StarrySkyCanvas } from "./StarrySkyCanvas";

const MAP_TORN_CLIP =
  "polygon(0.3% 1.8%, 4% 0.6%, 9% 2.1%, 15% 0.5%, 21% 1.9%, 28% 0.7%, 35% 2.2%, 42% 0.4%, 49% 1.8%, 56% 0.6%, 63% 2.1%, 70% 0.5%, 77% 1.9%, 84% 0.7%, 91% 2.2%, 96% 0.6%, 99.6% 1.8%, 99.2% 14%, 99.8% 28%, 99.1% 43%, 99.7% 58%, 99.1% 73%, 99.8% 87%, 99.4% 98.2%, 95% 99.4%, 89% 97.9%, 83% 99.5%, 76% 98.1%, 69% 99.3%, 62% 97.8%, 55% 99.4%, 48% 98.2%, 41% 99.5%, 34% 98.0%, 27% 99.3%, 20% 97.9%, 13% 99.4%, 7% 98.1%, 2% 99.2%, 0.4% 98.0%, 0.8% 85%, 0.2% 70%, 0.9% 55%, 0.3% 40%, 0.9% 26%, 0.2% 12%)";

export function HorizontalMapShell() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const targetScrollRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const [mapWidth, setMapWidth] = useState(3800);
  const [nightMode, setNightMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("night-atlas", nightMode);
  }, [nightMode]);

  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    const updateWidth = () => {
      setMapWidth(Math.max(2400, sheet.scrollWidth));
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(sheet);
    window.addEventListener("resize", updateWidth, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateWidth);
    };
  }, []);

  const kickInertiaLoop = useCallback(() => {
    const scroller = scrollRef.current;
    if (!scroller || isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    const step = () => {
      const el = scrollRef.current;
      if (!el) {
        isAnimatingRef.current = false;
        return;
      }
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      targetScrollRef.current = Math.max(
        0,
        Math.min(maxScroll, targetScrollRef.current)
      );
      const diff = targetScrollRef.current - el.scrollLeft;

      if (Math.abs(diff) < 0.5) {
        el.scrollLeft = targetScrollRef.current;
        isAnimatingRef.current = false;
        return;
      }

      el.scrollLeft += diff * 0.14;
      requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;

    const onWheel = (e: WheelEvent) => {
      if (document.querySelector('[role="dialog"]')) {
        return;
      }
      if (
        e.target instanceof HTMLElement &&
        e.target.closest('[data-vertical-scroll="true"], [data-modal-scroll="true"]')
      ) {
        return;
      }

      const delta =
        Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (delta === 0) return;

      e.preventDefault();
      if (!isAnimatingRef.current) {
        targetScrollRef.current = scroller.scrollLeft;
      }
      targetScrollRef.current += delta * 1.15;
      kickInertiaLoop();
    };

    scroller.addEventListener("wheel", onWheel, { passive: false });
    return () => scroller.removeEventListener("wheel", onWheel);
  }, [kickInertiaLoop]);

  const navigateToLandmark = useCallback(
    (landmarkId: string) => {
      const scroller = scrollRef.current;
      const target = document.getElementById(landmarkId);
      if (!scroller || !target) return;

      const sheetLeft = sheetRef.current?.offsetLeft ?? 0;
      const targetOffset =
        sheetLeft +
        target.offsetLeft -
        Math.max(0, (scroller.clientWidth - target.clientWidth) / 2);

      targetScrollRef.current = Math.max(
        0,
        Math.min(scroller.scrollWidth - scroller.clientWidth, targetOffset)
      );
      kickInertiaLoop();
    },
    [kickInertiaLoop]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if (
      e.target instanceof HTMLElement &&
      e.target.closest(
        "a, button, input, textarea, select, label, [role='dialog']"
      )
    ) {
      return;
    }
    const scroller = scrollRef.current;
    if (!scroller) return;
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = scroller.scrollLeft;
    targetScrollRef.current = scroller.scrollLeft;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !scrollRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    const nextScroll = dragStartScrollRef.current - dx;
    scrollRef.current.scrollLeft = nextScroll;
    targetScrollRef.current = nextScroll;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div className={nightMode ? "night-atlas" : ""}>
      <div className="wood-desk-bg atlas-transition relative flex h-screen w-screen flex-col overflow-hidden">
        <StarrySkyCanvas active={nightMode} />
        <ParchmentFilters />
        <Navbar
          onNavigate={navigateToLandmark}
          nightMode={nightMode}
          onToggleNightMode={() => setNightMode((prev) => !prev)}
        />

        <div
          ref={scrollRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="map-scroll-container relative z-10 flex min-h-0 w-screen flex-1 cursor-grab items-center overflow-x-auto overflow-y-hidden px-8 py-3 select-none active:cursor-grabbing sm:px-14"
        >
          {/* Physical Map Sheet Drop-Shadow onto Wood Desk / Night Sky */}
          <div
            style={{
              filter: "drop-shadow(0 18px 28px rgba(0, 0, 0, 0.85))",
            }}
            className="h-full max-h-[760px] min-h-[420px] shrink-0 py-1"
          >
            {/* Map Sheet Bounded Cleanly Inside flex-1 Viewport */}
            <div
              ref={sheetRef}
              className="relative flex h-full w-max items-stretch"
            >
              {/* Ragged & Charred Map Surface */}
              <div
                style={{
                  clipPath: MAP_TORN_CLIP,
                  filter: "url(#torn-edge)",
                }}
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
              >
                <MapTextureLayer nightMode={nightMode} />
              </div>

              <HorizontalAdventurerTrail
                scrollRef={scrollRef}
                mapWidth={mapWidth}
                nightMode={nightMode}
              />

              {/* Dedicated Inner Safe Zone: 36px Top Padding, 135px Bottom Traveler's Path */}
              <main className="relative z-30 flex h-full items-stretch gap-12 px-10 pt-9 pb-[135px] select-text sm:gap-16 sm:px-14">
                <Hero
                  scrollRef={scrollRef}
                  onNavigate={navigateToLandmark}
                  nightMode={nightMode}
                />
                <ExplorersLog />
                <Experience />
                <Projects />
                <SkillsAndCharter />
                <Contact />

                {/* Clean Decorative End Vignette Right After Send a Dispatch */}
                <div
                  aria-hidden="true"
                  className="flex shrink-0 flex-col items-center justify-center pr-10 text-center opacity-75 sm:pr-14"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-ink-faint">
                    <Compass className="h-7 w-7 text-orange-deep" />
                  </div>
                  <span className="mt-2 font-antique text-xs italic text-ink-muted">
                    Finis Chartae
                  </span>
                </div>
              </main>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
