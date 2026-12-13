import { useEffect, useState } from 'react';
import { isReducedMotionPreferred } from '../animations/motionSystem';

/**
 * Detects mobile/low-end devices, missing WebGL, or prefers-reduced-motion
 * so the app can cleanly fall back to 2D visuals.
 */
export function useIsLowEnd() {
  const [isLowEnd, setIsLowEnd] = useState(true);

  useEffect(() => {
    const check = () => {
      if (isReducedMotionPreferred()) {
        setIsLowEnd(true);
        return;
      }

      const isSmallScreen = window.innerWidth < 768;
      const lowCores =
        typeof navigator !== 'undefined' &&
        typeof navigator.hardwareConcurrency === 'number' &&
        navigator.hardwareConcurrency <= 4;

      let hasWebGL = false;
      try {
        const canvas = document.createElement('canvas');
        hasWebGL = Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
      } catch {
        hasWebGL = false;
      }

      setIsLowEnd(isSmallScreen || lowCores || !hasWebGL);
    };

    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  return isLowEnd;
}
