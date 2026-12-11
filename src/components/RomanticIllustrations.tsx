import { motion } from 'motion/react';

export function CuteBirthdayCake({
  candlesLit = true,
  onToggleCandles,
  size = 'md',
}: {
  candlesLit?: boolean;
  onToggleCandles?: () => void;
  size?: 'sm' | 'md';
}) {
  const sizeClass =
    size === 'sm'
      ? 'h-28 w-28 sm:h-36 sm:w-36'
      : 'h-32 w-32 sm:h-44 sm:w-44';

  return (
    <button
      type="button"
      onClick={onToggleCandles}
      aria-label={
        onToggleCandles
          ? candlesLit
            ? 'Tiup lilin ulang tahun'
            : 'Nyalakan lagi lilin ulang tahun'
          : 'Ilustrasi kue ulang tahun'
      }
      className={`group relative inline-flex items-center justify-center rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EC4899] ${
        onToggleCandles ? 'cursor-pointer' : 'cursor-default'
      }`}
    >
      <svg
        viewBox="0 0 220 220"
        className={`${sizeClass} drop-shadow-sm transition-transform duration-200 group-hover:scale-[1.03]`}
        aria-hidden="true"
      >
        {/* Soft glowing aura behind cake */}
        <circle cx="110" cy="118" r="88" fill="#FFE4EE" opacity="0.65" />

        {/* Plate */}
        <ellipse cx="110" cy="182" rx="76" ry="12" fill="#FFFFFF" stroke="#F9A8D4" strokeWidth="2.5" />
        <ellipse cx="110" cy="179" rx="64" ry="7" fill="#FFF0F5" />

        {/* Bottom cake tier */}
        <rect x="52" y="128" width="116" height="48" rx="14" fill="#FBCFE8" stroke="#F472B6" strokeWidth="2" />
        {/* Cream drip on bottom tier */}
        <path
          d="M52 134 Q64 148 76 136 Q88 150 100 136 Q112 150 124 136 Q136 150 148 136 Q158 147 168 134 L168 128 Q168 122 160 122 L60 122 Q52 122 52 128 Z"
          fill="#FFFDF9"
        />

        {/* Top cake tier */}
        <rect x="68" y="88" width="84" height="40" rx="12" fill="#FDE68A" stroke="#F59E0B" strokeWidth="1.8" />
        <path
          d="M68 95 Q78 108 88 96 Q98 108 110 96 Q122 108 132 96 Q142 107 152 95 L152 88 Q152 82 144 82 L76 82 Q68 82 68 88 Z"
          fill="#FFFFFF"
        />

        {/* Cute Ribbon Bow on bottom tier */}
        <g transform="translate(110 157)">
          <path d="M0 0 C-14 -10, -22 4, -8 8 Z" fill="#EC4899" />
          <path d="M0 0 C14 -10, 22 4, 8 8 Z" fill="#EC4899" />
          <circle cx="0" cy="2" r="4" fill="#BE185D" />
        </g>

        {/* Strawberries / Berries on top */}
        <circle cx="80" cy="83" r="5" fill="#FB7185" />
        <circle cx="140" cy="83" r="5" fill="#FB7185" />

        {/* 3 Candles */}
        {[86, 110, 134].map((cx, idx) => (
          <g key={cx}>
            <rect
              x={cx - 4}
              y="52"
              width="8"
              height="30"
              rx="4"
              fill={idx === 1 ? '#C084FC' : '#F472B6'}
            />
            <line
              x1={cx}
              y1="52"
              x2={cx}
              y2="46"
              stroke="#6B4F43"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {candlesLit && (
              <g className="animate-candle" style={{ transformOrigin: `${cx}px 46px` }}>
                <ellipse cx={cx} cy="38" rx="6.5" ry="9.5" fill="#FDE047" opacity="0.55" />
                <path
                  d={`M${cx} 28 C${cx + 5} 36, ${cx + 4} 45, ${cx} 45 C${cx - 4} 45, ${cx - 5} 36, ${cx} 28 Z`}
                  fill="#F59E0B"
                />
                <path
                  d={`M${cx} 33 C${cx + 2.5} 38, ${cx + 2} 43, ${cx} 43 C${cx - 2} 43, ${cx - 2.5} 38, ${cx} 33 Z`}
                  fill="#FEF08A"
                />
              </g>
            )}
          </g>
        ))}

        {/* Sparkles */}
        <path d="M40 72 L43 80 L51 83 L43 86 L40 94 L37 86 L29 83 L37 80 Z" fill="#F472B6" className="animate-twinkle" />
        <path d="M180 62 L182 68 L188 70 L182 72 L180 78 L178 72 L172 70 L178 68 Z" fill="#C084FC" className="animate-twinkle" />
      </svg>
    </button>
  );
}

export function HeartPadlock({
  unlocked,
  shaking,
}: {
  unlocked: boolean;
  shaking: boolean;
}) {
  return (
    <motion.div
      animate={
        shaking
          ? { x: [0, -10, 10, -8, 8, -4, 4, 0] }
          : unlocked
            ? { scale: [1, 1.12, 1] }
            : { y: [0, -4, 0] }
      }
      transition={
        shaking
          ? { duration: 0.45 }
          : unlocked
            ? { duration: 0.5 }
            : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
      }
      className="relative inline-flex items-center justify-center"
    >
      <svg viewBox="0 0 160 160" className="h-32 w-32 sm:h-36 sm:w-36" aria-hidden="true">
        <circle cx="80" cy="84" r="66" fill="#FFE4EE" opacity="0.7" />

        {/* Shackle */}
        <motion.path
          d="M54 66 V46 C54 30, 106 30, 106 46 V66"
          fill="none"
          stroke="#EC4899"
          strokeWidth="10"
          strokeLinecap="round"
          animate={unlocked ? { y: -14, rotate: -14 } : { y: 0, rotate: 0 }}
          style={{ originX: '106px', originY: '66px' }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        />

        {/* Heart Lock Body */}
        <path
          d="M80 134 C80 134, 34 106, 34 74 C34 56, 48 46, 62 46 C71 46, 77 51, 80 57 C83 51, 89 46, 98 46 C112 46, 126 56, 126 74 C126 106, 80 134, 80 134 Z"
          fill="#F472B6"
          stroke="#DB2777"
          strokeWidth="2.5"
        />

        {/* Shine */}
        <ellipse
          cx="52"
          cy="68"
          rx="6"
          ry="11"
          transform="rotate(-22 52 68)"
          fill="#FFFFFF"
          opacity="0.45"
        />

        {/* Keyhole */}
        <circle cx="80" cy="83" r="8" fill="#FFFDF9" />
        <path d="M76 87 L84 87 L86 103 L74 103 Z" fill="#FFFDF9" />
      </svg>
    </motion.div>
  );
}

export function CuteTeddyBadge({ className = 'h-16 w-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {/* Ears */}
      <circle cx="28" cy="28" r="13" fill="#D9A77E" />
      <circle cx="28" cy="28" r="7" fill="#FBCFE8" />
      <circle cx="72" cy="28" r="13" fill="#D9A77E" />
      <circle cx="72" cy="28" r="7" fill="#FBCFE8" />
      {/* Head */}
      <circle cx="50" cy="52" r="28" fill="#E6BC98" />
      {/* Cheeks */}
      <ellipse cx="33" cy="57" rx="5" ry="3.2" fill="#FDA4AF" opacity="0.7" />
      <ellipse cx="67" cy="57" rx="5" ry="3.2" fill="#FDA4AF" opacity="0.7" />
      {/* Eyes */}
      <circle cx="40" cy="47" r="3" fill="#4A2535" />
      <circle cx="60" cy="47" r="3" fill="#4A2535" />
      <circle cx="39" cy="46" r="1" fill="#FFFFFF" />
      <circle cx="59" cy="46" r="1" fill="#FFFFFF" />
      {/* Snout */}
      <ellipse cx="50" cy="57" rx="10" ry="8" fill="#FFFDF9" />
      <ellipse cx="50" cy="54" rx="4" ry="2.8" fill="#4A2535" />
      <path d="M47 60 Q50 63 53 60" stroke="#4A2535" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* Ribbon Bow */}
      <path d="M50 78 L39 72 L39 84 Z" fill="#EC4899" />
      <path d="M50 78 L61 72 L61 84 Z" fill="#EC4899" />
      <circle cx="50" cy="78" r="3.5" fill="#BE185D" />
    </svg>
  );
}

export function BloomingFlowerSvg({
  petalColor = '#F9A8D4',
  centerColor = '#FDE047',
  className = 'h-16 w-16',
  delay = 0,
}: {
  petalColor?: string;
  centerColor?: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      initial={{ scale: 0.4, opacity: 0, rotate: -25 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <g transform="translate(50 50)">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-22"
            rx="13"
            ry="20"
            fill={petalColor}
            opacity="0.92"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="11" fill={centerColor} />
      </g>
    </motion.svg>
  );
}

export function ButterflySvg({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <g transform="translate(40 40)">
        <ellipse cx="-14" cy="-8" rx="14" ry="11" transform="rotate(-24 -14 -8)" fill="#DDD6FE" />
        <ellipse cx="14" cy="-8" rx="14" ry="11" transform="rotate(24 14 -8)" fill="#DDD6FE" />
        <ellipse cx="-11" cy="10" rx="10" ry="8" transform="rotate(20 -11 10)" fill="#FBCFE8" />
        <ellipse cx="11" cy="10" rx="10" ry="8" transform="rotate(-20 11 10)" fill="#FBCFE8" />
        <rect x="-2" y="-13" width="4" height="26" rx="2" fill="#831843" />
      </g>
    </svg>
  );
}
