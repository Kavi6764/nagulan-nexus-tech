import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { fadeUpVariants } from '../animations/motionSystem';

/**
 * Reusable Call-To-Action band in Black, White & Orange.
 */
export default function CTASection({
  label = 'READY TO START?',
  heading = 'Have an Idea? Let Us Help You Build It.',
  description = 'Send us a quick message in plain words and we will show you a simple plan.',
  buttonText = 'Get Started',
  buttonTo = '/contact',
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#FAFAFA] py-16 text-[#0A0A0A] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUpVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, amount: 0.25 }}
          className="relative overflow-hidden rounded-3xl border border-neutral-800 bg-[#0A0A0A] px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16 lg:px-16"
        >
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#F45310]/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-[#FDAA10]/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-900 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FDAA10]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FDAA10]" aria-hidden="true" />
                {label}
              </span>
              <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
                {heading}
              </h2>
              {description && (
                <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
                  {description}
                </p>
              )}
            </div>

            <MagneticButton>
              <Link
                to={buttonTo}
                className="bg-brand-gradient group inline-flex min-h-[52px] shrink-0 items-center gap-3 rounded-full px-8 py-4 font-display text-base font-bold text-white shadow-lg transition-all duration-200 hover:shadow-brand-glow"
              >
                <span>{buttonText}</span>
                <ArrowUpRight
                  className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
