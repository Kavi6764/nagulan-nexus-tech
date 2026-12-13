import { useEffect, useRef } from 'react';
import lottie from 'lottie-web/build/player/lottie_light';
import { isReducedMotionPreferred } from '../../animations/motionSystem';

/**
 * Lightweight, accessible Lottie vector animation wrapper powered by lottie-web.
 * Automatically respects prefers-reduced-motion and cleans up on unmount.
 */
export default function LottieBadge({
  animationData,
  loop = true,
  className = 'h-7 w-7',
  ariaLabel,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !animationData) return undefined;

    const reduce = isReducedMotionPreferred();
    const anim = lottie.loadAnimation({
      container: el,
      renderer: 'svg',
      loop: reduce ? false : loop,
      autoplay: !reduce,
      animationData,
    });

    if (reduce) {
      anim.goToAndStop(Math.max(0, anim.totalFrames - 1), true);
    }

    return () => {
      anim.destroy();
    };
  }, [animationData, loop]);

  return (
    <span
      ref={containerRef}
      className={`inline-block shrink-0 ${className}`}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={!ariaLabel}
    />
  );
}
