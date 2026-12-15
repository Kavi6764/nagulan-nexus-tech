import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock, FileWarning, Sparkles, XCircle } from 'lucide-react';
import { beforeAfterData } from '../data/services';

const VIEW_MODES = [
  { id: 'both', label: 'Side by Side' },
  { id: 'before', label: 'Old Way Only' },
  { id: 'after', label: 'With Us Only' },
];

/**
 * Visual Side-by-Side Before & After comparison with interactive view switcher.
 */
export default function BeforeAfterSlider() {
  const [viewMode, setViewMode] = useState('both');
  const reduce = useReducedMotion();

  const showBefore = viewMode === 'both' || viewMode === 'before';
  const showAfter = viewMode === 'both' || viewMode === 'after';

  return (
    <div className="mx-auto max-w-6xl">
      {/* Interactive Mode Switcher */}
      <div className="mb-8 flex justify-center">
        <div
          role="group"
          aria-label="Comparison view mode"
          className="inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-neutral-200 bg-white p-1.5 shadow-sm"
        >
          {VIEW_MODES.map((mode) => {
            const active = viewMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setViewMode(mode.id)}
                aria-pressed={active}
                className={`min-h-[40px] rounded-full px-5 py-1.5 font-display text-xs font-bold transition-all sm:text-sm ${
                  active
                    ? 'bg-[#0A0A0A] text-white shadow-sm'
                    : 'text-neutral-600 hover:bg-neutral-100 hover:text-[#0A0A0A]'
                }`}
              >
                {mode.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Visual Comparison Cards */}
      <div
        className={`grid items-stretch gap-6 ${
          viewMode === 'both' ? 'grid-cols-1 lg:grid-cols-[1fr_auto_1fr]' : 'mx-auto max-w-2xl grid-cols-1'
        }`}
      >
        {/* BEFORE CARD */}
        {showBefore && (
          <motion.div
            layout={!reduce}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col justify-between rounded-3xl border border-neutral-200/90 bg-[#F3F4F6] p-6 sm:p-8"
          >
            <div>
              {/* Mini Visual Scene: Cluttered Paperwork */}
              <div className="mb-6 flex items-center justify-between rounded-2xl border border-neutral-200 bg-white/80 p-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-200 text-neutral-700">
                    <FileWarning className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Daily Reality
                    </p>
                    <p className="font-display text-sm font-bold text-[#0A0A0A]">
                      Scattered Notebooks &amp; Calls
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-neutral-200/80 px-2.5 py-1 text-xs font-semibold text-neutral-700">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Slow
                </span>
              </div>

              <span className="inline-flex rounded-full border border-neutral-300 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                Before — Traditional Way
              </span>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
                {beforeAfterData.before.title}
              </h3>
              <p className="mt-1 text-sm text-neutral-600">{beforeAfterData.before.subtitle}</p>

              <ul className="mt-6 space-y-3.5">
                {beforeAfterData.before.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 rounded-xl border border-neutral-200/80 bg-white/75 px-3.5 py-2.5 text-sm font-medium text-neutral-800"
                  >
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#F45310]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-2xl border border-neutral-200 bg-white/80 px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-neutral-600">
              Time-Consuming · Hard to Track
            </div>
          </motion.div>
        )}

        {/* CENTER ARROW (Desktop Side-by-Side) */}
        {viewMode === 'both' && (
          <div className="flex items-center justify-center py-1" aria-hidden="true">
            <div className="flex h-12 w-12 rotate-90 items-center justify-center rounded-full border border-orange-200 bg-[#FFF5F0] text-[#F45310] shadow-sm lg:rotate-0">
              <ArrowRight className="h-5 w-5" />
            </div>
          </div>
        )}

        {/* AFTER CARD */}
        {showAfter && (
          <motion.div
            layout={!reduce}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-orange-200/90 bg-gradient-to-br from-white via-[#FFF9F5] to-[#FFF1E6] p-6 shadow-[0_18px_45px_-20px_rgba(244,83,16,0.22)] sm:p-8"
          >
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#F45310] via-[#FDAA10] to-[#F45310]" />

            <div>
              {/* Mini Visual Scene: Organized Clear Screen */}
              <div className="mb-6 flex items-center justify-between rounded-2xl border border-orange-200/80 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="bg-brand-gradient inline-flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-sm">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#F45310]">
                      New Routine
                    </p>
                    <p className="font-display text-sm font-bold text-[#0A0A0A]">
                      One Clear, Organized Screen
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-orange-200 bg-[#FFF5F0] px-2.5 py-1 text-xs font-bold text-[#F45310]">
                  Fast &amp; Easy
                </span>
              </div>

              <span className="inline-flex rounded-full border border-orange-200 bg-[#FFF5F0] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#F45310]">
                After — With Nagulan Nexus
              </span>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
                {beforeAfterData.after.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#F45310]">{beforeAfterData.after.subtitle}</p>

              <ul className="mt-6 space-y-3.5">
                {beforeAfterData.after.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 rounded-xl border border-orange-200/70 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0A0A0A] shadow-[0_2px_8px_-4px_rgba(244,83,16,0.12)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#F45310]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-2xl border border-orange-200 bg-[#FFF5F0] px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-[#F45310]">
              Fast · Calm · Everything Saved Safely
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
