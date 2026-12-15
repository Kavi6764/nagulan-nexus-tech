import { motion, useReducedMotion } from 'framer-motion';

/**
 * Hero Visual Stage showcasing the glossy 3D Nexus node network,
 * tilted dashboard, smartphone, and "Bill saved" card.
 */
export default function FloatingScreensFallback() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      animate={reduce ? undefined : { y: [-4, 4, -4] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      className="relative mx-auto w-full max-w-[580px] overflow-hidden rounded-[2rem] border border-neutral-200/80 bg-white p-2 shadow-[0_26px_64px_-18px_rgba(10,10,10,0.14)]"
    >
      <img
        src="/images/hero-nexus-visual.jpg"
        alt="Illustration of connected Nexus idea nodes alongside a floating dashboard, mobile phone, and Bill saved card"
        className="h-auto w-full rounded-[1.5rem] object-cover"
        loading="eager"
        decoding="async"
      />
    </motion.div>
  );
}
