import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { fadeUpVariants } from '../animations/motionSystem';

/**
 * Reusable Call-To-Action band in White, Orange & Black.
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
          className="relative overflow-hidden rounded-3xl border border-orange-200/80 bg-gradient-to-br from-white via-[#FFF9F5] to-[#FFF1E6] px-6 py-12 text-[#0A0A0A] shadow-[0_20px_50px_-20px_rgba(244,83,16,0.2)] sm:px-12 sm:py-16 lg:px-16"
        >
          <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#F45310] via-[#FDAA10] to-[#F45310]" />
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#F45310]/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-[#FDAA10]/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-[#FFF5F0] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#F45310]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F45310]" aria-hidden="true" />
                {label}
              </span>
              <h2 className="mt-4 font-display text-2xl font-extrabold leading-[1.12] tracking-tight text-[#0A0A0A] sm:text-3xl lg:text-4xl">
                {heading}
              </h2>
              {description && (
                <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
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
