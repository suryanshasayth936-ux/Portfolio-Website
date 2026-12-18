"use client";

interface AdventurerSpriteProps {
  sheetUrl: string;
  frame: number;
  facingLeft: boolean;
  sizePx?: number;
  altLabel: string;
}

export function AdventurerSprite({
  sheetUrl,
  frame,
  facingLeft,
  sizePx = 110,
  altLabel,
}: AdventurerSpriteProps) {
  const clampedFrame = Math.max(0, Math.min(3, frame));
  const bgPosX = `${(clampedFrame / 3) * 100}%`;

  return (
    <div
      role="img"
      aria-label={altLabel}
      className="relative flex flex-col items-center"
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      {/* Subtle Ground Contact Shadow Ellipse Underneath Feet */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1 h-3 w-14 rounded-full bg-[#2c1b0e]/35 blur-[2px]"
      />

      {/* Sprite-Sheet Frame Viewport */}
      <div
        style={{
          width: `${sizePx}px`,
          height: `${sizePx}px`,
          backgroundImage: `url(${sheetUrl})`,
          backgroundSize: "400% 100%",
          backgroundPosition: `${bgPosX} 0%`,
          backgroundRepeat: "no-repeat",
          transform: facingLeft ? "scaleX(-1)" : "scaleX(1)",
          transition: "transform 160ms ease",
          filter: "drop-shadow(1px 3px 2px rgba(18, 8, 4, 0.32))",
        }}
      />
    </div>
  );
}
