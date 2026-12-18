import type { ReactNode } from "react";

interface TornScrapProps {
  children: ReactNode;
  className?: string;
  variant?: "a" | "b" | "c";
  withStain?: boolean;
  withPin?: boolean;
}

const CLIP_PATHS: Record<"a" | "b" | "c", string> = {
  a: "polygon(1% 2%, 14% 0.5%, 28% 2.2%, 44% 0.6%, 61% 2%, 78% 0.4%, 93% 1.8%, 99% 0.8%, 98.5% 18%, 99.6% 37%, 98% 58%, 99.4% 79%, 98.2% 97%, 84% 99.2%, 66% 97.6%, 48% 99.4%, 31% 97.8%, 14% 99.2%, 1.4% 97.5%, 0.4% 78%, 1.8% 57%, 0.5% 36%, 1.6% 17%)",
  b: "polygon(0.8% 1%, 19% 2.4%, 36% 0.5%, 54% 2.1%, 72% 0.7%, 89% 2.3%, 99.2% 1.2%, 98.2% 24%, 99.5% 47%, 98.1% 71%, 99.3% 96%, 81% 98.8%, 62% 97.2%, 42% 99.3%, 22% 97.6%, 0.9% 98.9%, 1.9% 73%, 0.5% 49%, 1.8% 25%)",
  c: "polygon(1.4% 1.6%, 17% 0.4%, 34% 2%, 52% 0.5%, 70% 1.9%, 86% 0.6%, 98.8% 1.5%, 99.4% 21%, 98% 43%, 99.5% 66%, 98.4% 88%, 99% 98.4%, 79% 97.4%, 58% 99.4%, 39% 97.5%, 18% 99.2%, 1.2% 98%, 0.4% 74%, 1.7% 50%, 0.6% 27%)",
};

export function TornScrap({
  children,
  className = "",
  variant = "a",
  withStain = false,
  withPin = false,
}: TornScrapProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Torn & Charred Paper Backing (adapts smoothly to Day Parchment vs Smoked Vellum Night Watch) */}
      <div
        aria-hidden="true"
        style={{
          clipPath: CLIP_PATHS[variant],
          filter: "url(#torn-edge)",
        }}
        className="atlas-transition pointer-events-none absolute -inset-2 -z-10 bg-scrap-bg shadow-[inset_0_0_24px_rgba(26,15,8,0.52),inset_0_0_48px_rgba(59,34,18,0.34),inset_0_0_6px_#1a0f08]"
      />
      <div
        aria-hidden="true"
        style={{ clipPath: CLIP_PATHS[variant] }}
        className="parchment-tile pointer-events-none absolute -inset-2 -z-10 opacity-20 mix-blend-multiply"
      />
      {/* Antique Gold Inner Rim in Night Watch Mode */}
      <div
        aria-hidden="true"
        className="atlas-transition pointer-events-none absolute inset-1 -z-10 rounded-xs border border-scrap-border/35"
      />

      {withStain && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-5 bottom-4 -z-10 h-24 w-24 rounded-full opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(122,79,37,0.06) 48%, rgba(122,79,37,0.34) 64%, rgba(92,56,30,0.44) 70%, transparent 74%)",
          }}
        />
      )}

      {withPin && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 left-6 z-20 h-4 w-4 rounded-full border-2 border-[#1a0f08] bg-gradient-to-b from-[#F2B84B] to-[#D97724] shadow-[1px_2px_0px_#1a0f08]"
        />
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}
