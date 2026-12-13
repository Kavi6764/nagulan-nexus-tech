import { motion, useReducedMotion } from 'framer-motion';
import CompanyLogo from './CompanyLogo';
import SectionHeading from './SectionHeading';
import { siteConfig } from '../data/siteConfig';

/**
 * 2D Brand Identity Showcase in White, Orange & Black.
 */
export default function LogoShowcase() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="brand-identity-heading"
      className="relative overflow-hidden border-y border-neutral-200 bg-[#FFF5F0]/60 py-16 text-[#0A0A0A] sm:py-24"
    >
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading
            label="WHO WE ARE"
            heading="A Friendly Partner for Your Digital Journey"
            description="Nagulan Nexus Technology helps businesses of every size turn everyday challenges into simple software."
            theme="light"
            align="center"
          />
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97, y: 14 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-10 max-w-3xl"
        >
          <div className="relative flex flex-col items-center justify-center rounded-3xl border border-neutral-200 bg-white px-6 py-10 shadow-card sm:px-12 sm:py-14">
            <div className="rounded-2xl border border-orange-200 bg-white px-8 py-6 shadow-sm">
              <CompanyLogo
                eager
                containerClassName="justify-center w-full"
                className="max-h-24 w-auto sm:max-h-36 md:max-h-44"
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-neutral-200 pt-5 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-600">
              <span className="inline-flex items-center gap-2 text-[#0A0A0A]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F45310]" />
                {siteConfig.companyName}
              </span>
              <span aria-hidden="true" className="hidden text-neutral-300 sm:inline">
                ·
              </span>
              <span className="text-[#F45310]">{siteConfig.tagline}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
