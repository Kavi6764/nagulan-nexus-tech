import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { LayoutGrid, ListChecks, ShieldCheck } from 'lucide-react';

const MARQUEE_ITEMS = [
  'Business Websites',
  'Mobile Phone Apps',
  'Custom Software',
  'Easy Screen Design',
  '100% Ownership',
  'Friendly Support',
  'Zero Tech Jargon',
];

const COUNTERS = [
  {
    value: 4,
    suffix: ' Steps',
    label: 'From Idea to Launch',
    helper: 'Simple, guided process from day one',
    Icon: ListChecks,
  },
  {
    value: 6,
    suffix: ' Tools',
    label: 'Tailored Digital Solutions',
    helper: 'Web, mobile, design, cloud & more',
    Icon: LayoutGrid,
  },
  {
    value: 100,
    suffix: '%',
    label: 'Your Business Owns Everything',
    helper: 'Full source code, accounts & data',
    Icon: ShieldCheck,
  },
];

function AnimatedCounter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) {
      setDisplay(value);
      return undefined;
    }

    let frameId;
    const duration = 900;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, reduce]);

  return (
    <span ref={ref} className="font-display text-3xl font-extrabold tracking-tight tabular-nums text-[#0A0A0A] sm:text-4xl">
      {display}
      <span className="text-brand-gradient">{suffix}</span>
    </span>
  );
}

/**
 * Continuous capability marquee strip + elevated stat cards in White, Orange & Black.
 */
export default function MarqueeStrip() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-y border-neutral-200/80 bg-[#FAFAFA] py-12 sm:py-14">
      {/* Subtle warm radial glow behind the stats */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto h-56 max-w-4xl rounded-full bg-[radial-gradient(circle,rgba(244,83,16,0.08)_0%,rgba(253,170,16,0.04)_45%,transparent_72%)] blur-2xl"
      />

      {/* Marquee Ticker with smooth edge fades */}
      <div className="relative mx-auto max-w-7xl overflow-hidden py-2" aria-hidden="true">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#FAFAFA] to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#FAFAFA] to-transparent sm:w-28" />

        <motion.div
          animate={reduce ? undefined : { x: ['0%', '-50%'] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          className="flex w-max shrink-0 items-center gap-4 pr-4"
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-2.5 rounded-full border border-neutral-200/90 bg-white px-5 py-2 font-display text-sm font-semibold text-[#0A0A0A] shadow-[0_2px_10px_-4px_rgba(10,10,10,0.08)]"
            >
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#F45310] to-[#FDAA10] shadow-[0_0_8px_rgba(244,83,16,0.55)]" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Elevated 3-Column Stat Cards */}
      <div className="relative z-10 mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 px-4 sm:grid-cols-3 sm:gap-6 sm:px-6 lg:px-8">
        {COUNTERS.map((counter, idx) => {
          const Icon = counter.Icon;
          return (
            <motion.div
              key={counter.label}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={reduce ? undefined : { y: -4 }}
              className="group relative overflow-hidden rounded-2xl border border-neutral-200/90 bg-white p-6 text-center shadow-[0_12px_32px_-16px_rgba(10,10,10,0.12)] transition-colors duration-300 hover:border-[#F45310]/40 hover:shadow-[0_18px_38px_-14px_rgba(244,83,16,0.18)] sm:p-7"
            >
              {/* Top orange accent bar */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F45310] via-[#FDAA10] to-[#F45310] opacity-85 transition-opacity group-hover:opacity-100" />

              <div className="mx-auto mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#F45310]/15 bg-[#FFF5F0] text-[#F45310] transition-transform duration-300 group-hover:scale-105">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>

              <div>
                <AnimatedCounter value={counter.value} suffix={counter.suffix} />
              </div>

              <p className="mt-2 font-display text-base font-bold text-[#0A0A0A]">
                {counter.label}
              </p>
              <p className="mt-1 text-xs font-medium text-neutral-500">
                {counter.helper}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
