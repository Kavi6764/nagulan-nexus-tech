import { motion, useReducedMotion } from 'framer-motion';

/**
 * 2D Hero Visual matching the reference composition:
 * Left: Animated orange & black Nexus node network with glowing gold-orange gem core.
 * Right: Floating white dashboard window, black mobile phone, and "Bill saved" chip.
 */
export default function FloatingScreensFallback() {
  const reduce = useReducedMotion();

  const networkNodes = [
    { cx: 52, cy: 132, r: 9, fill: '#F45310' },
    { cx: 74, cy: 196, r: 7, fill: '#0A0A0A' },
    { cx: 92, cy: 62, r: 11, fill: '#0A0A0A' },
    { cx: 148, cy: 40, r: 10, fill: '#F45310' },
    { cx: 46, cy: 256, r: 8, fill: '#F45310' },
    { cx: 108, cy: 292, r: 8, fill: '#0A0A0A' },
    { cx: 162, cy: 266, r: 9, fill: '#F45310' },
    { cx: 198, cy: 198, r: 7, fill: '#0A0A0A' },
  ];

  const networkEdges = [
    [52, 132, 128, 168],
    [74, 196, 128, 168],
    [92, 62, 128, 168],
    [148, 40, 128, 168],
    [46, 256, 128, 168],
    [108, 292, 128, 168],
    [162, 266, 128, 168],
    [198, 198, 128, 168],
    [52, 132, 92, 62],
    [92, 62, 148, 40],
    [52, 132, 74, 196],
    [74, 196, 46, 256],
    [46, 256, 108, 292],
    [108, 292, 162, 266],
    [162, 266, 198, 198],
    [148, 40, 198, 198],
  ];

  return (
    <div
      className="relative mx-auto flex h-[360px] w-full max-w-[540px] items-center justify-center overflow-visible rounded-3xl border border-neutral-200/80 bg-white/95 p-5 shadow-[0_24px_60px_-15px_rgba(10,10,10,0.12)] sm:h-[400px]"
      role="img"
      aria-label="Illustration of connected Nexus idea nodes alongside a floating dashboard, mobile phone, and Bill saved card"
    >
      {/* Subtle warm inner tint */}
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-[#FFF5F0]/50 via-white to-neutral-50/70"
        aria-hidden="true"
      />

      {/* Dashed orange orbit ellipse */}
      <svg
        viewBox="0 0 520 380"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <ellipse
          cx="345"
          cy="192"
          rx="165"
          ry="92"
          transform="rotate(-10 345 192)"
          stroke="#F45310"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
      </svg>

      {/* Left: Animated Nexus Node Network + Glowing Gem Core */}
      <svg
        viewBox="0 0 240 340"
        className="relative z-10 -ml-3 h-[310px] w-[210px] shrink-0 sm:h-[340px] sm:w-[230px]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="coreGemGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDAA10" stopOpacity="0.6" />
            <stop offset="65%" stopColor="#F45310" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#F45310" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="gemFacet" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE082" />
            <stop offset="50%" stopColor="#FDAA10" />
            <stop offset="100%" stopColor="#F45310" />
          </linearGradient>
        </defs>

        {/* Edges */}
        {networkEdges.map(([x1, y1, x2, y2], idx) => (
          <line
            key={`edge-${idx}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={idx % 3 === 0 ? '#0A0A0A' : '#F45310'}
            strokeOpacity={idx % 3 === 0 ? '0.28' : '0.45'}
            strokeWidth="1.35"
          />
        ))}

        {/* Glowing Center Core Gem */}
        <circle cx="128" cy="168" r="50" fill="url(#coreGemGlow)" />
        <motion.g
          animate={reduce ? undefined : { scale: [1, 1.06, 1], rotate: [0, 6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '128px', originY: '168px' }}
        >
          <polygon
            points="128,136 154,154 146,188 110,188 102,154"
            fill="url(#gemFacet)"
            stroke="#FFF7ED"
            strokeWidth="2"
          />
          <polygon
            points="128,136 142,162 128,188 114,162"
            fill="#FFFBEB"
            fillOpacity="0.45"
          />
        </motion.g>

        {/* Glossy Orange & Black Orbs */}
        {networkNodes.map((n, idx) => (
          <motion.g
            key={`node-${idx}`}
            animate={reduce ? undefined : { y: idx % 2 === 0 ? [-3, 3, -3] : [3, -3, 3] }}
            transition={{ duration: 3 + (idx % 3) * 0.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx={n.cx} cy={n.cy} r={n.r} fill={n.fill} />
            <circle cx={n.cx - n.r * 0.3} cy={n.cy - n.r * 0.3} r={n.r * 0.25} fill="#FFFFFF" fillOpacity="0.55" />
          </motion.g>
        ))}
      </svg>

      {/* Right: Floating Dashboard + Black Phone + "Bill saved" Chip */}
      <div className="relative z-20 -ml-8 flex-1 sm:-ml-6">
        {/* Dashboard Window */}
        <motion.div
          animate={reduce ? undefined : { y: [-4, 4, -4] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-[92%] -rotate-3 rounded-2xl border border-neutral-200 bg-white p-3.5 shadow-lg sm:p-4"
        >
          {/* Dark/Light Window Top Bar */}
          <div className="flex items-center gap-1.5 rounded-lg bg-[#0A0A0A] px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[#F45310]" />
            <span className="h-2 w-2 rounded-full bg-[#FDAA10]" />
            <span className="h-2 w-2 rounded-full bg-white/80" />
          </div>

          <div className="mt-3 grid grid-cols-12 items-center gap-2.5">
            {/* 4 Orange/Black Bars */}
            <div className="col-span-7 flex h-16 items-end gap-1.5 rounded-xl bg-neutral-50 p-2">
              <div className="h-[48%] w-1/4 rounded-t bg-[#FDAA10]" />
              <div className="h-[80%] w-1/4 rounded-t bg-[#F45310]" />
              <div className="h-[62%] w-1/4 rounded-t bg-[#0A0A0A]" />
              <div className="h-[95%] w-1/4 rounded-t bg-[#F45310]" />
            </div>

            {/* Donut Chart */}
            <div className="col-span-5 flex items-center justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-[6px] border-[#0A0A0A] border-r-[#F45310] border-t-[#FDAA10]">
                <div className="h-3.5 w-3.5 rounded-full bg-white" />
              </div>
            </div>
          </div>

          <div className="mt-2.5 space-y-1.5">
            <div className="h-1.5 w-3/4 rounded-full bg-neutral-200" />
            <div className="h-1.5 w-1/2 rounded-full bg-neutral-100" />
          </div>
        </motion.div>

        {/* Overlapping Black Phone (+6 deg) */}
        <motion.div
          animate={reduce ? undefined : { y: [4, -4, 4] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-8 right-0 z-30 w-28 rotate-[6deg] rounded-2xl border-2 border-neutral-800 bg-[#0A0A0A] p-1.5 shadow-2xl sm:right-1 sm:w-32"
        >
          <div className="rounded-xl bg-white p-2">
            <div className="flex items-center gap-1.5">
              <span className="h-4 w-4 rounded-md bg-[#F45310]" />
              <div className="h-1.5 w-10 rounded-full bg-neutral-200" />
            </div>
            {/* Mini bar chart inside phone */}
            <div className="mt-2 flex h-9 items-end gap-1 rounded-lg bg-neutral-50 p-1.5">
              <div className="h-[40%] w-1/4 rounded-t bg-neutral-800" />
              <div className="h-[75%] w-1/4 rounded-t bg-[#F45310]" />
              <div className="h-[55%] w-1/4 rounded-t bg-[#FDAA10]" />
              <div className="h-[90%] w-1/4 rounded-t bg-[#0A0A0A]" />
            </div>
            <div className="mt-2 space-y-1">
              <div className="h-3.5 rounded bg-neutral-100" />
              <div className="h-3.5 rounded bg-neutral-100" />
            </div>
            <div className="mt-2 h-4 w-full rounded-full bg-[#F45310]" />
          </div>
        </motion.div>

        {/* Overlapping "Bill saved" Chip Card */}
        <motion.div
          animate={reduce ? undefined : { y: [-3, 4, -3] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-6 -left-10 z-30 flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 shadow-lg sm:-left-12 sm:px-4 sm:py-2"
        >
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F45310] text-[10px] font-bold text-white">
            ✓
          </span>
          <span className="font-display text-xs font-bold text-[#0A0A0A] sm:text-sm">
            Bill saved
          </span>
        </motion.div>
      </div>
    </div>
  );
}
