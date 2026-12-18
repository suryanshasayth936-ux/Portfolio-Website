function GalleonEtching({
  className,
  nightMode,
  flip = false,
}: {
  className: string;
  nightMode: boolean;
  flip?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`atlas-transition pointer-events-none absolute ${className}`}
      style={{
        backgroundColor: nightMode ? "#D9A85B" : "#3D2817",
        opacity: nightMode ? 0.2 : 0.24,
        mixBlendMode: nightMode ? "screen" : "multiply",
        maskImage: "url('/assets/map-illustrations/galleon-etching.png')",
        WebkitMaskImage: "url('/assets/map-illustrations/galleon-etching.png')",
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
        transform: flip ? "scaleX(-1)" : undefined,
      }}
    />
  );
}

export function MapTextureLayer({ nightMode }: { nightMode: boolean }) {
  const ink = nightMode ? "#D9A85B" : "#3D2817";
  const inkOpacity = nightMode ? 0.22 : 0.25;
  const subtleBehindText = nightMode ? 0.09 : 0.09;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden select-none"
    >
      {/* Day Parchment vs Midnight Astral Chart Base */}
      <div
        className="atlas-transition absolute inset-0"
        style={{
          background: nightMode
            ? "linear-gradient(90deg, #141824 0%, #1c2233 24%, #151a28 48%, #1e2436 72%, #141824 100%)"
            : "linear-gradient(90deg, #e5cd9f 0%, #eedbb6 20%, #e1c693 42%, #edd9b3 64%, #e2c590 84%, #ebd6ad 100%)",
        }}
      />

      {/* Real Fibrous Parchment Texture */}
      <div
        className={`parchment-tile atlas-transition absolute inset-0 ${
          nightMode ? "opacity-20" : "opacity-90"
        }`}
        style={{ mixBlendMode: nightMode ? "soft-light" : "multiply" }}
      />

      {/* Vertical & Horizontal Fold Creases */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(90deg,
              transparent 16.5%, rgba(18,8,4,0.12) 16.65%, rgba(255,248,225,0.16) 16.8%, transparent 17.1%,
              transparent 33.2%, rgba(18,8,4,0.1) 33.35%, rgba(255,248,225,0.14) 33.5%, transparent 33.8%,
              transparent 50%, rgba(18,8,4,0.12) 50.15%, rgba(255,248,225,0.18) 50.3%, transparent 50.6%,
              transparent 66.5%, rgba(18,8,4,0.1) 66.65%, rgba(255,248,225,0.14) 66.8%, transparent 67.1%,
              transparent 83.2%, rgba(18,8,4,0.12) 83.35%, rgba(255,248,225,0.16) 83.5%, transparent 83.8%
            ),
            linear-gradient(180deg,
              transparent 48.5%, rgba(18,8,4,0.1) 48.7%, rgba(255,248,225,0.18) 49.1%, transparent 49.5%
            )
          `,
        }}
      />

      {/* Alpha-Masked Vintage Galleon Etchings in Open Sea Margins */}
      <GalleonEtching
        nightMode={nightMode}
        className="bottom-[136px] left-[28px] h-28 w-28 sm:h-32 sm:w-32"
      />
      <GalleonEtching
        nightMode={nightMode}
        flip
        className="top-[18px] left-[1630px] h-28 w-28 sm:h-32 sm:w-32"
      />
      <GalleonEtching
        nightMode={nightMode}
        className="bottom-[132px] left-[2160px] h-24 w-24 sm:h-28 sm:w-28"
      />

      {/* Progressive Isekai World Biomes: Fine-Line Ink Etchings */}
      <svg
        viewBox="0 0 5600 760"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ mixBlendMode: nightMode ? "screen" : "multiply" }}
        className="atlas-transition absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="beacon-cone" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#F5B041" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F5B041" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Faint Latitude/Longitude & Rhumb Lines Behind Text (8%-10% opacity) */}
        <g stroke={ink} strokeWidth="0.8" strokeOpacity={subtleBehindText}>
          <line x1="0" y1="88" x2="5600" y2="88" />
          <line x1="0" y1="380" x2="5600" y2="380" strokeDasharray="10 8" />
          <line x1="0" y1="628" x2="5600" y2="628" />
          <line x1="860" y1="0" x2="860" y2="760" strokeDasharray="6 6" />
          <line x1="1580" y1="0" x2="1580" y2="760" />
          <line x1="2390" y1="0" x2="2390" y2="760" strokeDasharray="6 6" />
          <line x1="3340" y1="0" x2="3340" y2="760" />
          <line x1="4580" y1="0" x2="4580" y2="760" strokeDasharray="6 6" />

          {/* Radiating Compass Rhumb Lines from Starting Camp & Citadel */}
          <line x1="720" y1="220" x2="1560" y2="720" />
          <line x1="720" y1="220" x2="1680" y2="40" />
          <line x1="720" y1="220" x2="40" y2="640" />
          <line x1="3120" y1="110" x2="4120" y2="690" />
          <line x1="3120" y1="110" x2="2200" y2="680" />
        </g>

        {/* ============================================================
            BIOME 1: STARTING CAMP (Far Left Coastline & Harbor Village)
           ============================================================ */}
        <g stroke={ink} strokeOpacity={inkOpacity} strokeLinecap="round" strokeLinejoin="round">
          {/* Rugged Western Coastline & Hatching */}
          <path
            d="M 18 65 C 55 120, 42 210, 74 295 C 96 355, 62 440, 88 530 C 110 595, 165 628, 255 636"
            strokeWidth="1.6"
          />
          <path
            d="M 32 72 C 68 125, 56 212, 86 294 C 108 352, 74 438, 98 525"
            strokeWidth="0.7"
            strokeDasharray="3 4"
          />
          {/* Small Wooden Harbor Pier & Explorer Village Tents (Lower-Left Margin) */}
          <g transform="translate(135, 545)" strokeWidth="1.2">
            {/* Wooden Dock */}
            <line x1="0" y1="54" x2="54" y2="54" />
            <line x1="10" y1="54" x2="10" y2="68" />
            <line x1="28" y1="54" x2="28" y2="68" />
            <line x1="46" y1="54" x2="46" y2="68" />
            {/* Harbor Cottage */}
            <rect x="64" y="34" width="26" height="20" />
            <polygon points="60,34 77,18 94,34" />
            <line x1="68" y1="29" x2="86" y2="29" strokeWidth="0.7" />
            {/* Camp Tents */}
            <polygon points="98,54 114,28 130,54" />
            <line x1="114" y1="28" x2="114" y2="54" strokeWidth="0.8" />
            <polygon points="134,54 148,32 162,54" />
            <line x1="114" y1="20" x2="114" y2="28" />
            <polygon points="114,20 124,23 114,26" />
          </g>
        </g>

        {/* ============================================================
            BIOME 2: WHISPERING WOODS & RIVER (Gap: Hero -> Explorer's Log)
           ============================================================ */}
        <g stroke={ink} strokeOpacity={inkOpacity} strokeLinecap="round" strokeLinejoin="round">
          {/* Winding Ink River Flowing Top-to-Bottom */}
          <path
            d="M 865 0 C 835 90, 915 170, 875 265 C 838 355, 920 450, 882 545 C 858 605, 895 660, 875 760"
            strokeWidth="1.5"
          />
          <path
            d="M 885 0 C 855 90, 935 170, 895 265 C 858 355, 940 450, 902 545 C 878 605, 915 660, 895 760"
            strokeWidth="1.3"
          />
          {/* Tiny Arched Stone Bridge Over River */}
          <g transform="translate(855, 592)" strokeWidth="1.3">
            <path d="M 0 18 Q 28 2 56 18" />
            <path d="M 4 24 Q 28 10 52 24" />
            <line x1="14" y1="13" x2="14" y2="21" strokeWidth="0.8" />
            <line x1="28" y1="9" x2="28" y2="17" strokeWidth="0.8" />
            <line x1="42" y1="13" x2="42" y2="21" strokeWidth="0.8" />
          </g>

          {/* Rolling Hatched Hills & Pine Tree Clusters */}
          <path d="M 790 120 Q 825 85 860 118" strokeWidth="1.2" />
          <path d="M 905 135 Q 945 96 985 134" strokeWidth="1.2" />
          {[
            [808, 72],
            [828, 86],
            [844, 66],
            [918, 82],
            [938, 70],
            [956, 88],
            [802, 540],
            [822, 558],
            [924, 545],
            [944, 562],
          ].map(([tx, ty], i) => (
            <g key={`pine-${i}`} transform={`translate(${tx}, ${ty})`} strokeWidth="1.1">
              <polygon points="0,0 -7,11 7,11" />
              <polygon points="0,7 -9,19 9,19" />
              <line x1="0" y1="19" x2="0" y2="24" />
            </g>
          ))}
        </g>

        {/* ============================================================
            BIOME 3: OPEN-SOURCE SEAS (Ocean Ripples, Isles & Sea Serpent)
           ============================================================ */}
        <g stroke={ink} strokeOpacity={inkOpacity} strokeLinecap="round" strokeLinejoin="round">
          {/* Uncharted Tiny Islands */}
          <path d="M 1920 75 Q 1965 38 2015 72 Q 1975 94 1920 75 Z" strokeWidth="1.3" />
          <path d="M 1955 56 L 1966 42 L 1978 57" strokeWidth="1" />
          <path d="M 1515 588 Q 1560 562 1605 585 Q 1565 604 1515 588 Z" strokeWidth="1.2" />

          {/* Swaying Ocean Contour Ripples (Upper & Lower Margins) */}
          <g className="map-ripple-sway" strokeWidth="1.1">
            <path d="M 1640 120 Q 1660 112 1680 120 T 1720 120 T 1760 120" />
            <path d="M 2060 95 Q 2080 87 2100 95 T 2140 95" />
            <path d="M 1710 582 Q 1732 574 1754 582 T 1798 582" />
            <path d="M 2020 595 Q 2042 587 2064 595 T 2108 595" />
          </g>

          {/* Etched Coiled Sea Serpent & Kraken Tentacles (Lower Sea Space) */}
          <g transform="translate(1820, 525)" strokeWidth="1.4">
            {/* Serpent Coils */}
            <path d="M 0 65 C 12 34, 38 34, 48 64" />
            <path d="M 8 65 C 18 46, 32 46, 40 64" strokeWidth="0.9" />
            <path d="M 62 66 C 78 24, 112 24, 126 65" />
            <path d="M 74 66 C 86 40, 104 40, 114 65" strokeWidth="0.9" />
            {/* Dorsal Fin Spikes */}
            <path d="M 88 30 L 92 18 L 98 30 L 106 20 L 108 33" strokeWidth="1" />
            {/* Serpent Head */}
            <path d="M 136 62 C 142 32, 162 20, 180 28 L 194 24 L 184 38 L 192 46 L 170 46 C 160 48, 156 56, 154 64" />
            <circle cx="170" cy="34" r="1.8" fill={ink} />
            {/* Curling Tentacle Tips */}
            <path d="M -28 64 C -38 44, -24 28, -16 38 C -10 45, -20 52, -24 44" strokeWidth="1.2" />
            {/* Water Ripples Underneath */}
            <path d="M -40 68 Q 20 63 80 68 T 205 68" strokeWidth="1" strokeDasharray="8 4" />
          </g>
        </g>

        {/* ============================================================
            BIOME 4: HIGHLAND PEAKS & CITADEL (Upper Sky & Peaks)
           ============================================================ */}
        <g stroke={ink} strokeOpacity={inkOpacity} strokeLinecap="round" strokeLinejoin="round">
          {/* Dramatic Sweeping Hatched Mountain Range (Upper Background) */}
          <g transform="translate(2420, 26)" strokeWidth="1.3">
            <path d="M 0 118 L 58 46 L 104 110 L 166 28 L 222 114 L 278 52 L 325 116" />
            {/* Cross-Hatch Slope Shading */}
            <path d="M 58 46 L 68 86 M 48 64 L 62 72 M 40 78 L 58 88" strokeWidth="0.85" />
            <path d="M 166 28 L 180 88 M 150 52 L 172 64 M 138 72 L 166 86" strokeWidth="0.85" />
            <path d="M 278 52 L 288 94 M 264 72 L 282 82" strokeWidth="0.85" />
          </g>

          {/* Medieval Fantasy Citadel Perched on Eastern Peak */}
          <g transform="translate(2985, 22)" strokeWidth="1.3">
            {/* Peak Base */}
            <path d="M -25 122 L 22 68 L 122 68 L 165 122" />
            <line x1="15" y1="86" x2="36" y2="96" strokeWidth="0.8" />
            <line x1="112" y1="82" x2="136" y2="96" strokeWidth="0.8" />
            {/* Left & Right Towers */}
            <rect x="24" y="34" width="18" height="34" />
            <polygon points="21,34 33,14 45,34" />
            <rect x="98" y="34" width="18" height="34" />
            <polygon points="95,34 107,14 119,34" />
            {/* Central Keep & Pennant */}
            <rect x="42" y="22" width="56" height="46" />
            <polygon points="56,22 70,2 84,22" />
            <line x1="70" y1="2" x2="70" y2="-8" />
            <polygon points="70,-8 82,-4 70,0" />
            {/* Arched Gate & Masonry Hatching */}
            <path d="M 62 68 L 62 52 A 8 8 0 0 1 78 52 L 78 68" />
            <line x1="48" y1="36" x2="62" y2="36" strokeWidth="0.7" />
            <line x1="74" y1="44" x2="90" y2="44" strokeWidth="0.7" />
          </g>

          {/* Floating Isekai Sky-Island with Cascading Waterfall */}
          <g transform="translate(2770, 26)" strokeWidth="1.2">
            <path d="M 0 36 Q 38 24 78 36 L 62 68 L 42 84 L 24 66 Z" />
            <line x1="18" y1="48" x2="30" y2="62" strokeWidth="0.8" />
            <line x1="46" y1="46" x2="54" y2="62" strokeWidth="0.8" />
            {/* Mini Trees */}
            <polygon points="20,32 26,16 32,32" />
            <polygon points="34,30 42,12 50,30" />
            {/* Cascading Waterfall Lines */}
            <path d="M 56 36 C 58 62, 54 88, 57 115" strokeDasharray="6 3" strokeWidth="1" />
            <path d="M 61 36 C 63 60, 60 84, 62 108" strokeDasharray="4 4" strokeWidth="0.8" />
          </g>

          {/* Tiny Slow-Drifting Etched Airship in Upper Sky */}
          <g className="map-sky-drift">
            <g transform="translate(2875, 42)" strokeWidth="1.15">
              <ellipse cx="26" cy="14" rx="22" ry="10" />
              <path d="M 10 14 Q 26 8 42 14" strokeWidth="0.7" />
              <path d="M 10 14 Q 26 20 42 14" strokeWidth="0.7" />
              <polygon points="4,14 -4,9 -2,19" />
              <rect x="17" y="27" width="18" height="7" />
              <line x1="19" y1="24" x2="19" y2="27" strokeWidth="0.8" />
              <line x1="33" y1="24" x2="33" y2="27" strokeWidth="0.8" />
            </g>
          </g>
        </g>

        {/* ============================================================
            BIOME 5: ARCANE LAKE & SPIRE (Gap: Map Legend -> Academy Charter)
           ============================================================ */}
        <g stroke={ink} strokeOpacity={inkOpacity} strokeLinecap="round" strokeLinejoin="round">
          {/* Calm Inland Lake with Swaying Ripple Lines */}
          <path
            d="M 3800 545 C 3850 518, 3960 520, 4005 548 C 4030 568, 3995 604, 3920 608 C 3845 612, 3775 578, 3800 545 Z"
            strokeWidth="1.3"
          />
          <g className="map-ripple-sway" strokeWidth="0.9">
            <line x1="3845" y1="556" x2="3915" y2="556" />
            <line x1="3875" y1="572" x2="3955" y2="572" />
            <line x1="3835" y1="585" x2="3895" y2="585" />
          </g>

          {/* Ancient Wizard's Observatory Tower / Spire (Open Gap) */}
          <g transform="translate(3880, 28)" strokeWidth="1.3">
            <rect x="16" y="42" width="28" height="84" />
            <path d="M 10 42 L 30 6 L 50 42 Z" />
            <circle cx="30" cy="4" r="3" />
            <line x1="42" y1="22" x2="58" y2="12" strokeWidth="1.5" />
            {/* Spiral Masonry Hatches */}
            <line x1="18" y1="62" x2="34" y2="62" strokeWidth="0.7" />
            <line x1="26" y1="82" x2="42" y2="82" strokeWidth="0.7" />
            <line x1="18" y1="102" x2="36" y2="102" strokeWidth="0.7" />
            <path d="M 24 126 L 24 112 A 6 6 0 0 1 36 112 L 36 126" />
          </g>

          {/* Scattered Rune Stones */}
          <g transform="translate(3755, 530)" strokeWidth="1.2">
            <polygon points="0,32 4,6 14,2 20,10 22,32" />
            <line x1="10" y1="12" x2="10" y2="24" strokeWidth="0.9" />
            <line x1="6" y1="16" x2="14" y2="16" strokeWidth="0.9" />
          </g>
          <g transform="translate(4025, 520)" strokeWidth="1.2">
            <polygon points="0,28 5,4 15,8 18,28" />
            <circle cx="9" cy="14" r="2.5" strokeWidth="0.8" />
          </g>
        </g>

        {/* ============================================================
            BIOME 6: JOURNEY'S END (Coastal Cliff, Stone Lighthouse & Birds)
           ============================================================ */}
        <g stroke={ink} strokeOpacity={inkOpacity} strokeLinecap="round" strokeLinejoin="round">
          {/* Far-Right Coastal Cliff */}
          <path
            d="M 5340 620 L 5375 430 L 5425 365 L 5525 365 L 5565 440 L 5580 625"
            strokeWidth="1.5"
          />
          <line x1="5380" y1="455" x2="5435" y2="475" strokeWidth="0.9" />
          <line x1="5490" y1="420" x2="5540" y2="455" strokeWidth="0.9" />
          <line x1="5360" y1="530" x2="5440" y2="555" strokeWidth="0.9" />

          {/* Tall Stone Lighthouse / Beacon */}
          <g transform="translate(5438, 178)" strokeWidth="1.4">
            <polygon points="10,187 18,48 44,48 52,187" />
            {/* Masonry Band Lines */}
            <line x1="16" y1="82" x2="46" y2="82" strokeWidth="0.8" />
            <line x1="14" y1="118" x2="48" y2="118" strokeWidth="0.8" />
            <line x1="12" y1="154" x2="50" y2="154" strokeWidth="0.8" />
            {/* Gallery & Lantern Room */}
            <rect x="13" y="42" width="36" height="6" />
            <rect x="19" y="20" width="24" height="22" />
            <polygon points="15,20 31,4 47,20" />
            <line x1="31" y1="4" x2="31" y2="-4" />
          </g>

          {/* Tiny Ink Birds & Coastal Waves */}
          <path d="M 5320 120 Q 5330 112 5338 120 Q 5346 112 5356 120" strokeWidth="1.1" />
          <path d="M 5370 95 Q 5378 88 5384 95 Q 5390 88 5398 95" strokeWidth="1" />
          <path d="M 5260 590 Q 5285 578 5310 590 T 5360 590" className="map-ripple-sway" strokeWidth="1.1" />
        </g>

        {/* Starry Night Living Lights: Warm Lit Windows & Lighthouse Beam */}
        {nightMode && (
          <g>
            {/* Harbor Village Warm Lit Windows */}
            <rect x="206" y="586" width="5" height="6" fill="#F5B041" fillOpacity="0.85" />
            <rect x="215" y="586" width="4" height="6" fill="#F5B041" fillOpacity="0.7" />
            {/* Citadel Tower Windows */}
            <rect x="3015" y="64" width="4" height="6" fill="#F5B041" fillOpacity="0.9" />
            <rect x="3052" y="58" width="5" height="8" fill="#F5B041" fillOpacity="0.9" />
            <rect x="3090" y="64" width="4" height="6" fill="#F5B041" fillOpacity="0.85" />
            {/* Wizard Observatory Window */}
            <circle cx="3910" cy="84" r="3.5" fill="#F5B041" fillOpacity="0.9" />
            {/* Lighthouse Lantern Glow & Sweeping Warm Beam */}
            <circle cx="5469" cy="209" r="7" fill="#F5B041" fillOpacity="0.95" />
            <polygon
              points="5469,209 5180,125 5180,295"
              fill="url(#beacon-cone)"
              className="night-beacon-beam"
            />
          </g>
        )}
      </svg>

      {/* Charred-Brown / Obsidian Burn Strictly Confined to Outer 18px-24px Rim */}
      <div
        className="atlas-transition absolute inset-0"
        style={{
          boxShadow: nightMode
            ? "inset 0 0 24px rgba(6,7,11,0.92), inset 0 0 12px rgba(6,7,11,0.95), inset 0 0 5px #06070B"
            : "inset 0 0 24px rgba(59,29,12,0.72), inset 0 0 14px rgba(18,8,4,0.82), inset 0 0 5px #120804",
        }}
      />
    </div>
  );
}
