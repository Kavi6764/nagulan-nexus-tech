import { HOME_CHAPTERS } from '../data/scrollChapters';

/**
 * Centralized Animation Design System for Nagulan Nexus Technology.
 * Single source of truth for durations, easings, Framer Motion variants,
 * GSAP ScrollTrigger scroll presets, and 3D/reduced-motion capability guards.
 */

export const MOTION_EASE = {
  smooth: [0.22, 1, 0.36, 1],
  cinematic: [0.16, 1, 0.3, 1],
  gsapSmooth: 'power3.out',
  gsapInOut: 'sine.inOut',
  gsapBounce: 'back.out(1.4)',
  springSoft: { type: 'spring', stiffness: 220, damping: 24 },
  springSnappy: { type: 'spring', stiffness: 360, damping: 28 },
};

export const MOTION_DURATION = {
  fast: 0.22,
  normal: 0.5,
  slow: 0.85,
  preloader: 0.9,
};

export const SCROLL_DEFAULTS = {
  start: 'top 82%',
  end: 'bottom 20%',
  once: true,
};

export const SCROLL_PRESETS = {
  masterScrub: 1,
  chapterRanges: HOME_CHAPTERS,
};

export function isReducedMotionPreferred() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isLowEndOrMobileDevice() {
  if (typeof window === 'undefined') return true;
  const isSmallScreen = window.innerWidth < 768;
  const lowCores =
    typeof navigator !== 'undefined' &&
    typeof navigator.hardwareConcurrency === 'number' &&
    navigator.hardwareConcurrency <= 4;
  return isSmallScreen || Boolean(lowCores);
}

export function canEnable3D() {
  if (isReducedMotionPreferred()) return false;
  if (typeof window === 'undefined') return false;
  if (isLowEndOrMobileDevice()) return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.normal,
      delay,
      ease: MOTION_EASE.smooth,
    },
  }),
};

export const scalePopVariants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: MOTION_DURATION.normal,
      delay,
      ease: MOTION_EASE.smooth,
    },
  }),
};

export const splitTextContainer = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.08,
    },
  },
};

export const splitTextWord = {
  hidden: { opacity: 0, y: 26, rotateX: 18 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.55,
      ease: MOTION_EASE.cinematic,
    },
  },
};

export const pageTransitionVariants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: MOTION_EASE.smooth },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.25, ease: MOTION_EASE.smooth },
  },
};
