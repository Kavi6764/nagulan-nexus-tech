import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import CompanyLogo from './CompanyLogo';
import { siteConfig } from '../data/siteConfig';
import { MOTION_EASE } from '../animations/motionSystem';

/**
 * Brief logo reveal preloader in White, Orange & Black.
 */
export default function Preloader() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(() => !reduce);

  useEffect(() => {
    if (reduce) {
      setVisible(false);
      return undefined;
    }

    const timer = setTimeout(() => {
      setVisible(false);
    }, 900);

    return () => clearTimeout(timer);
  }, [reduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="site-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: MOTION_EASE.cinematic } }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0A0A0A] px-6 text-white"
          aria-live="polite"
          aria-label="Loading Nagulan Nexus Technology"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: MOTION_EASE.cinematic }}
            className="flex flex-col items-center"
          >
            <div className="rounded-2xl bg-white px-5 py-3 shadow-2xl">
              <CompanyLogo eager className="h-12 w-auto sm:h-14" />
            </div>

            <p className="mt-5 font-mono text-xs uppercase tracking-[0.22em] text-[#FDAA10]">
              {siteConfig.tagline}
            </p>

            <div className="mt-5 h-1 w-48 overflow-hidden rounded-full bg-neutral-800">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.8, ease: MOTION_EASE.cinematic }}
                className="bg-brand-gradient h-full w-full rounded-full"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
