import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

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
  { value: 4, suffix: ' Steps', label: 'From Idea to Launch' },
  { value: 6, suffix: ' Tools', label: 'Tailored Digital Solutions' },
  { value: 100, suffix: '%', label: 'Your Business Owns Everything' },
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
    <span ref={ref} className="font-display text-4xl font-extrabold tabular-nums text-white sm:text-5xl">
      {display}
      <span className="text-brand-gradient">{suffix}</span>
    </span>
  );
}

/**
 * Continuous capability marquee strip + factual animated counters in Black, White & Orange.
 */
export default function MarqueeStrip() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-y border-neutral-800 bg-[#0A0A0A] py-12 text-white">
      <div className="relative flex overflow-hidden py-2" aria-hidden="true">
        <motion.div
          animate={reduce ? undefined : { x: ['0%', '-50%'] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          className="flex shrink-0 items-center gap-6 pr-6"
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-3 rounded-full border border-neutral-700 bg-neutral-900 px-5 py-2 font-display text-sm font-semibold text-neutral-200"
            >
              <span className="h-2 w-2 rounded-full bg-[#F45310]" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
        {COUNTERS.map((counter) => (
          <div
            key={counter.label}
            className="rounded-2xl border border-neutral-800 bg-neutral-900/90 p-6 text-center"
          >
            <AnimatedCounter value={counter.value} suffix={counter.suffix} />
            <p className="mt-2 text-sm font-medium text-neutral-300">{counter.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
