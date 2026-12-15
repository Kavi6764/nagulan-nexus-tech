import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, FolderCheck, Users } from 'lucide-react';
import LottieBadge from '../animations/LottieBadge';
import { syncOrbitLottie } from '../../animations/lottieData';
import { isReducedMotionPreferred } from '../../animations/motionSystem';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 2: The Problem — Warm 2D Desk Illustration Card (White, Orange & Black).
 */
export function ProblemCartoonIllustration() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5 }}
      className="relative mx-auto w-full max-w-md select-none"
      aria-hidden="true"
    >
      <div className="relative overflow-hidden rounded-[1.75rem] border border-neutral-200 bg-white p-5 shadow-card">
        <div className="relative overflow-hidden rounded-2xl border border-orange-100 bg-[#FFF5F0]">
          <img
            src="/images/story/problem-desk.jpg"
            alt=""
            className="h-60 w-full object-cover object-center sm:h-64"
            loading="lazy"
          />
        </div>

        <div className="mt-3 rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
          Paper Slips · Missed Calls · Stress
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Friendly flat-illustrated character for Section 3 (Our Solution).
 */
function FriendlyPersonIllustration() {
  const reduce = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 140 160"
      className="h-44 w-36 shrink-0"
      fill="none"
      aria-hidden="true"
      animate={reduce ? undefined : { y: [0, -4, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Subtle accent dots */}
      <circle cx="24" cy="48" r="4" fill="#FDAA10" />
      <circle cx="116" cy="42" r="3.5" fill="#F45310" />
      <circle cx="20" cy="88" r="3" fill="#22C55E" />
      <circle cx="120" cy="90" r="3" fill="#0A0A0A" fillOpacity="0.2" />

      {/* Ground shadow */}
      <ellipse cx="70" cy="144" rx="40" ry="7" fill="#0A0A0A" fillOpacity="0.08" />

      {/* Orange shirt / shoulders */}
      <path
        d="M32 138 C32 112 48 100 70 100 C92 100 108 112 108 138 Z"
        fill="#F45310"
      />
      {/* Shirt collar */}
      <path d="M58 100 Q70 112 82 100" fill="#FFFFFF" />

      {/* Neck */}
      <rect x="61" y="86" width="18" height="18" rx="7" fill="#F6B98E" />

      {/* Ears */}
      <circle cx="44" cy="64" r="6" fill="#F6B98E" />
      <circle cx="96" cy="64" r="6" fill="#F6B98E" />

      {/* Face */}
      <rect x="46" y="34" width="48" height="56" rx="24" fill="#FBC8A4" />

      {/* Hair */}
      <path
        d="M44 58 C42 36 56 24 72 24 C88 24 98 36 96 58 C92 44 82 40 70 40 C58 40 48 45 44 58 Z"
        fill="#1F2937"
      />

      {/* Eyes */}
      <circle cx="60" cy="62" r="3.2" fill="#0A0A0A" />
      <circle cx="80" cy="62" r="3.2" fill="#0A0A0A" />

      {/* Friendly smile */}
      <path
        d="M61 73 Q70 81 79 73"
        stroke="#0A0A0A"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

const SOLUTION_ROWS = [
  { label: 'Orders Organized', Icon: Check },
  { label: 'Customers Happy', Icon: Users },
  { label: 'Records Saved Safely', Icon: FolderCheck },
];

/**
 * Section 3: Our Solution — Friendly Character + Clean White Organized Screen.
 */
export function SolutionVisualIllustration() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || isReducedMotionPreferred()) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.solution-row-item', {
        x: -14,
        opacity: 0,
        duration: 0.55,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-md select-none" aria-hidden="true">
      <div className="overflow-hidden rounded-[1.75rem] border border-neutral-200 bg-white p-5 shadow-card">
        <div className="flex flex-col items-center gap-4 rounded-2xl bg-[#FAFAFA] p-4 sm:flex-row">
          <FriendlyPersonIllustration />

          <div className="w-full rounded-2xl border border-neutral-200/90 bg-white p-3.5 shadow-[0_12px_28px_-12px_rgba(10,10,10,0.12)]">
            <div className="mb-3 flex items-center justify-between border-b border-neutral-100 pb-2">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F45310]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FDAA10]" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </div>
              <LottieBadge animationData={syncOrbitLottie} className="h-4 w-4" />
            </div>

            <div className="space-y-2">
              {SOLUTION_ROWS.map(({ label, Icon }) => (
                <div
                  key={label}
                  className="solution-row-item flex items-center gap-2.5 rounded-xl border border-neutral-200/80 bg-[#FAFAFA] px-3 py-2 text-xs font-semibold text-[#0A0A0A]"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#FFF5F0] text-[#F45310]">
                    <Icon className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-3 rounded-2xl border border-orange-200 bg-[#FFF5F0] px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-[#F45310]">
          One Clear Screen · Everything in One Place
        </div>
      </div>
    </div>
  );
}

/**
 * Section 4: Mini 2D Animated Step Illustrations (1..4) in White, Orange & Black.
 */
export function ProcessStepIllustration({ stepNumber }) {
  const reduce = useReducedMotion();

  if (stepNumber === '01') {
    return (
      <svg viewBox="0 0 160 110" className="h-24 w-full" fill="none" aria-hidden="true">
        <rect x="33" y="20" width="94" height="58" rx="16" fill="#FFF5F0" stroke="#F45310" strokeWidth="2.5" />
        <path d="M55 78 L48 92 L70 78 Z" fill="#FFF5F0" stroke="#F45310" strokeWidth="2.5" strokeLinejoin="round" />
        <motion.circle
          cx="80"
          cy="49"
          r="15"
          fill="#FEF3C7"
          animate={reduce ? undefined : { scale: [1, 1.12, 1] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          style={{ originX: '80px', originY: '49px' }}
        />
        <circle cx="80" cy="47" r="8.5" fill="#FDAA10" />
        <rect x="76" y="57" width="8" height="4" rx="2" fill="#0A0A0A" />
      </svg>
    );
  }

  if (stepNumber === '02') {
    return (
      <svg viewBox="0 0 160 110" className="h-24 w-full" fill="none" aria-hidden="true">
        <rect x="30" y="18" width="100" height="72" rx="14" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="2.5" />
        <rect x="42" y="30" width="76" height="11" rx="5.5" fill="#0A0A0A" />
        <motion.rect
          x="42"
          y="48"
          width="34"
          height="30"
          rx="6"
          fill="#FFF5F0"
          stroke="#F45310"
          strokeWidth="2"
          animate={reduce ? undefined : { y: [48, 46, 48] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        />
        <rect x="84" y="48" width="34" height="12" rx="4" fill="#FDAA10" />
        <rect x="84" y="66" width="34" height="12" rx="4" fill="#D4D4D4" />
      </svg>
    );
  }

  if (stepNumber === '03') {
    return (
      <svg viewBox="0 0 160 110" className="h-24 w-full" fill="none" aria-hidden="true">
        <rect x="28" y="18" width="104" height="72" rx="14" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="2.5" />
        <motion.rect
          x="42"
          y="33"
          width="36"
          height="22"
          rx="6"
          fill="#F45310"
          animate={reduce ? undefined : { opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
        <motion.rect
          x="84"
          y="33"
          width="34"
          height="22"
          rx="6"
          fill="#FDAA10"
          animate={reduce ? undefined : { opacity: [1, 0.75, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
        <rect x="42" y="65" width="76" height="8" rx="4" fill="#E5E5E5" />
        <motion.rect
          x="42"
          y="65"
          width="56"
          height="8"
          rx="4"
          fill="#F45310"
          animate={reduce ? undefined : { width: [24, 76, 24] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 160 110" className="h-24 w-full" fill="none" aria-hidden="true">
      {/* Soft launch glow */}
      <ellipse cx="80" cy="84" rx="28" ry="6" fill="#F45310" fillOpacity="0.1" />

      <motion.g
        animate={reduce ? undefined : { y: [0, -4, 0], x: [0, 2, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Flame */}
        <motion.path
          d="M54 72 C46 76 42 84 44 88 C48 90 56 86 60 78 Z"
          fill="#FDAA10"
          animate={reduce ? undefined : { scale: [0.92, 1.1, 0.92] }}
          transition={{ duration: 0.7, repeat: Infinity }}
          style={{ originX: '54px', originY: '76px' }}
        />
        {/* Fins */}
        <path d="M62 56 L48 58 L58 68 Z" fill="#F45310" stroke="#0A0A0A" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M76 70 L74 84 L64 74 Z" fill="#F45310" stroke="#0A0A0A" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Rocket body */}
        <path
          d="M58 64 C66 44 86 30 106 26 C102 46 88 66 68 74 Z"
          fill="#FFFFFF"
          stroke="#0A0A0A"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Orange nose tip */}
        <path
          d="M90 32 C96 29 101 27 106 26 C105 31 103 36 100 42 Z"
          fill="#F45310"
          stroke="#0A0A0A"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Window */}
        <circle cx="80" cy="52" r="6" fill="#FDAA10" stroke="#0A0A0A" strokeWidth="2.2" />
      </motion.g>
    </svg>
  );
}
