import { motion, useReducedMotion } from 'framer-motion';
import { pageTransitionVariants } from '../animations/motionSystem';

/**
 * Cinematic page transition wrapper driven by motionSystem presets,
 * respecting prefers-reduced-motion.
 */
export default function PageTransition({ children }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={pageTransitionVariants.initial}
      animate={pageTransitionVariants.animate}
      exit={pageTransitionVariants.exit}
    >
      {children}
    </motion.div>
  );
}
