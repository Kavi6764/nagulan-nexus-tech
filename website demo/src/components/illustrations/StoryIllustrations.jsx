import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import InteractiveCharacter from '../animations/InteractiveCharacter';
import LottieBadge from '../animations/LottieBadge';
import { syncOrbitLottie } from '../../animations/lottieData';
import { isReducedMotionPreferred } from '../../animations/motionSystem';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 2: The Problem — GSAP Parallax Papers + Rigged Stressed Character (White, Orange & Black).
 */
export function ProblemCartoonIllustration() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || isReducedMotionPreferred()) return undefined;

    const ctx = gsap.context(() => {
      gsap.to('.problem-paper-left', {
        y: -12,
        rotation: -6,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.problem-paper-right', {
        y: 10,
        rotation: 8,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.problem-alert-ping', {
        scale: 1.15,
        duration: 0.9,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
        transformOrigin: 'center',
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-md select-none" aria-hidden="true">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-neutral-200 bg-white p-6 shadow-card">
        <div className="relative flex items-center justify-center rounded-2xl bg-[#FFF5F0] py-5">
          <div className="problem-paper-left absolute left-4 top-6 rounded-xl border border-neutral-200 bg-white p-3 shadow-sm">
            <div className="h-2 w-12 rounded bg-[#F45310]" />
            <div className="mt-2 h-1.5 w-10 rounded bg-neutral-200" />
            <div className="mt-1.5 h-1.5 w-14 rounded bg-neutral-200" />
          </div>

          <div className="problem-paper-right absolute right-4 top-5 rounded-xl border border-orange-200 bg-white p-3 shadow-sm">
            <div className="h-2 w-12 rounded bg-[#FDAA10]" />
            <div className="mt-2 h-1.5 w-14 rounded bg-neutral-200" />
            <div className="mt-1.5 h-1.5 w-9 rounded bg-neutral-200" />
          </div>

          <div className="problem-alert-ping absolute bottom-16 right-8 flex h-10 w-10 items-center justify-center rounded-full bg-[#F45310] font-display text-lg font-extrabold text-white shadow-md">
            !
          </div>

          <InteractiveCharacter state="stressed" shirtColor="#262626" className="h-52 w-48" />
        </div>

        <div className="mt-3 rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
          Paper Slips · Missed Calls · Stress
        </div>
      </div>
    </div>
  );
}

/**
 * Section 3: Our Solution — Rigged Happy Character + Organized Black/Orange Screen.
 */
export function SolutionVisualIllustration() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || isReducedMotionPreferred()) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.solution-row-item', {
        x: -16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.16,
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
      <div className="overflow-hidden rounded-[1.75rem] border border-neutral-200 bg-white p-6 shadow-card">
        <div className="flex flex-col items-center gap-4 rounded-2xl bg-[#FAFAFA] p-4 sm:flex-row">
          <InteractiveCharacter state="celebrate" shirtColor="#F45310" className="h-44 w-40 shrink-0" />

          <div className="w-full rounded-2xl border border-neutral-800 bg-[#0A0A0A] p-4 text-white shadow-lg">
            <div className="mb-3 flex items-center justify-between border-b border-neutral-800 pb-2">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F45310]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FDAA10]" />
                <span className="h-2.5 w-2.5 rounded-full bg-white" />
              </div>
              <LottieBadge animationData={syncOrbitLottie} className="h-4 w-4" />
            </div>

            <div className="space-y-2.5">
              {['Orders Organized', 'Customers Happy', 'Records Saved Safely'].map((label) => (
                <div
                  key={label}
                  className="solution-row-item flex items-center gap-2.5 rounded-xl bg-neutral-900 px-3 py-2 text-xs font-semibold text-white"
                >
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F45310] text-[10px] font-bold text-white">
                    ✓
                  </span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-3 rounded-2xl border border-orange-200 bg-[#FFF5F0] px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-[#F45310]">
          One Clear Screen · Everything Saved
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
        <rect x="24" y="20" width="94" height="62" rx="16" fill="#FFF5F0" stroke="#F45310" strokeWidth="2.5" />
        <path d="M46 82 L38 96 L62 82 Z" fill="#FFF5F0" stroke="#F45310" strokeWidth="2.5" strokeLinejoin="round" />
        <motion.circle
          cx="71"
          cy="51"
          r="16"
          fill="#FEF3C7"
          animate={reduce ? undefined : { scale: [1, 1.12, 1] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          style={{ originX: '71px', originY: '51px' }}
        />
        <circle cx="71" cy="49" r="9" fill="#FDAA10" />
        <rect x="67" y="59" width="8" height="4" rx="2" fill="#0A0A0A" />
        <circle cx="128" cy="36" r="10" fill="#0A0A0A" fillOpacity="0.08" />
        <circle cx="128" cy="36" r="5" fill="#0A0A0A" />
      </svg>
    );
  }

  if (stepNumber === '02') {
    return (
      <svg viewBox="0 0 160 110" className="h-24 w-full" fill="none" aria-hidden="true">
        <rect x="28" y="16" width="104" height="78" rx="14" fill="#FAFAFA" stroke="#0A0A0A" strokeWidth="2.5" />
        <rect x="42" y="30" width="76" height="12" rx="6" fill="#0A0A0A" />
        <motion.rect
          x="42"
          y="50"
          width="34"
          height="30"
          rx="6"
          fill="#FFFFFF"
          stroke="#F45310"
          strokeWidth="2"
          animate={reduce ? undefined : { y: [50, 48, 50] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        />
        <rect x="84" y="50" width="34" height="12" rx="4" fill="#FDAA10" />
        <rect x="84" y="68" width="34" height="12" rx="4" fill="#D4D4D4" />
      </svg>
    );
  }

  if (stepNumber === '03') {
    return (
      <svg viewBox="0 0 160 110" className="h-24 w-full" fill="none" aria-hidden="true">
        <rect x="26" y="20" width="108" height="72" rx="14" fill="#0A0A0A" stroke="#262626" strokeWidth="2.5" />
        <motion.rect
          x="40"
          y="36"
          width="38"
          height="22"
          rx="6"
          fill="#F45310"
          animate={reduce ? undefined : { opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
        <motion.rect
          x="84"
          y="36"
          width="36"
          height="22"
          rx="6"
          fill="#FDAA10"
          animate={reduce ? undefined : { opacity: [1, 0.7, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
        <rect x="40" y="68" width="80" height="8" rx="4" fill="#262626" />
        <motion.rect
          x="40"
          y="68"
          width="60"
          height="8"
          rx="4"
          fill="#F45310"
          animate={reduce ? undefined : { width: [24, 80, 24] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 160 110" className="h-24 w-full" fill="none" aria-hidden="true">
      <rect x="34" y="16" width="92" height="78" rx="16" fill="#FFF5F0" stroke="#F45310" strokeWidth="2.5" />
      <motion.circle
        cx="80"
        cy="55"
        r="22"
        fill="#F45310"
        animate={reduce ? undefined : { scale: [1, 1.08, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ originX: '80px', originY: '55px' }}
      />
      <path
        d="M70 55 L77 62 L91 48"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
