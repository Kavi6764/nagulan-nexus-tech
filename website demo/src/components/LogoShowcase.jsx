import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageCircleHeart, ShieldCheck, Sparkles } from 'lucide-react';
import CompanyLogo from './CompanyLogo';
import SectionHeading from './SectionHeading';
import { siteConfig } from '../data/siteConfig';

const BRAND_PILLARS = [
  {
    title: 'Plain English',
    subtitle: 'No confusing tech words',
    Icon: MessageCircleHeart,
  },
  {
    title: 'Built to Last',
    subtitle: 'Clean, reliable software',
    Icon: ShieldCheck,
  },
  {
    title: 'Full Ownership',
    subtitle: '100% yours from day one',
    Icon: Sparkles,
  },
];

/**
 * 2D Brand Identity Showcase in White, Orange & Black.
 */
export default function LogoShowcase() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="brand-identity-heading"
      className="relative overflow-hidden border-y border-neutral-200 bg-[#FFF5F0]/55 py-16 text-[#0A0A0A] sm:py-24"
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
          className="mx-auto mt-10 max-w-4xl"
        >
          <div className="relative overflow-hidden rounded-3xl border border-neutral-200/90 bg-white px-6 py-10 shadow-[0_18px_45px_-20px_rgba(10,10,10,0.14)] sm:px-10 sm:py-12">
            {/* Top orange accent bar */}
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#F45310] via-[#FDAA10] to-[#F45310]" />

            {/* Subtle warm glow behind logo */}
            <div
              aria-hidden="true"
              className="pointer-events-none mx-auto flex flex-col items-center justify-center"
            />
            <div className="relative flex flex-col items-center justify-center py-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-44 w-72 rounded-full bg-[radial-gradient(circle,rgba(244,83,16,0.08)_0%,rgba(253,170,16,0.04)_50%,transparent_75%)] blur-xl"
              />
              <CompanyLogo
                eager
                containerClassName="relative z-10 justify-center w-full"
                className="max-h-24 w-auto mix-blend-multiply sm:max-h-32 md:max-h-36"
              />
            </div>

            {/* 3 Clear Brand Pillars */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {BRAND_PILLARS.map(({ title, subtitle, Icon }) => (
                <div
                  key={title}
                  className="flex items-center gap-3.5 rounded-2xl border border-neutral-200/80 bg-[#FAFAFA] p-4 transition-colors hover:border-orange-200 hover:bg-[#FFF9F5]"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-200/80 bg-[#FFF5F0] text-[#F45310]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[#0A0A0A]">{title}</p>
                    <p className="text-xs text-neutral-600">{subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom bar */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200/80 pt-5 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-600">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="inline-flex items-center gap-2 text-[#0A0A0A]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F45310]" />
                  {siteConfig.companyName}
                </span>
                <span aria-hidden="true" className="hidden text-neutral-300 sm:inline">
                  ·
                </span>
                <span className="text-[#F45310]">{siteConfig.tagline}</span>
              </div>

              <Link
                to="/about"
                className="group inline-flex items-center gap-1.5 font-display text-xs font-bold normal-case tracking-normal text-[#0A0A0A] transition-colors hover:text-[#F45310]"
              >
                <span>About Our Company</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
