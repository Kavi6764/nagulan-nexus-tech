import { useState } from 'react';
import { CheckCircle2, MoveHorizontal, XCircle } from 'lucide-react';
import { beforeAfterData } from '../data/services';

/**
 * Interactive Before / After comparison slider in White, Orange & Black.
 */
export default function BeforeAfterSlider() {
  const [splitPercent, setSplitPercent] = useState(50);

  return (
    <div className="mx-auto max-w-5xl">
      <div className="rounded-3xl border border-neutral-200 bg-white p-4 shadow-card sm:p-6">
        <div className="relative min-h-[380px] overflow-hidden rounded-2xl border border-neutral-200 bg-[#0A0A0A] sm:min-h-[340px]">
          {/* Base Layer: AFTER (With Nagulan Nexus — Black + Orange/Gold) */}
          <div className="flex h-full min-h-[380px] flex-col justify-center bg-gradient-to-br from-[#0A0A0A] via-[#171717] to-[#29150A] p-6 sm:min-h-[340px] sm:p-10">
            <div className="ml-auto max-w-md text-left">
              <span className="inline-flex rounded-full border border-[#F45310]/40 bg-[#F45310]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FDAA10]">
                After — With Nagulan Nexus
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                {beforeAfterData.after.title}
              </h3>
              <p className="mt-1 text-sm text-[#FDAA10]">{beforeAfterData.after.subtitle}</p>
              <ul className="mt-5 space-y-3">
                {beforeAfterData.after.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-neutral-100 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FDAA10]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Clipped Overlay Layer: BEFORE (Old Manual Way — Crisp Light/Gray) */}
          <div
            className="absolute inset-0 flex flex-col justify-center bg-[#FAFAFA] p-6 sm:p-10"
            style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
          >
            <div className="max-w-md">
              <span className="inline-flex rounded-full border border-neutral-300 bg-neutral-200 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                Before — Traditional Way
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
                {beforeAfterData.before.title}
              </h3>
              <p className="mt-1 text-sm text-neutral-600">{beforeAfterData.before.subtitle}</p>
              <ul className="mt-5 space-y-3">
                {beforeAfterData.before.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-neutral-800 sm:text-base">
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#F45310]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Vertical Divider + Handle */}
          <div
            className="pointer-events-none absolute bottom-0 top-0 z-20 w-0.5 bg-[#F45310] shadow-[0_0_16px_rgba(244,83,16,0.75)]"
            style={{ left: `${splitPercent}%` }}
            aria-hidden="true"
          >
            <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F45310] bg-white text-[#F45310] shadow-lg">
              <MoveHorizontal className="h-5 w-5" />
            </div>
          </div>

          {/* Accessible Range Input Overlay */}
          <input
            type="range"
            min={10}
            max={90}
            value={splitPercent}
            onChange={(e) => setSplitPercent(Number(e.target.value))}
            aria-label="Drag to compare Before and After"
            aria-valuemin={10}
            aria-valuemax={90}
            aria-valuenow={splitPercent}
            aria-valuetext={`${splitPercent}% showing Traditional Way`}
            className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-neutral-600">
          <button
            type="button"
            onClick={() => setSplitPercent(85)}
            className="min-h-[40px] rounded-full border border-neutral-300 bg-neutral-100 px-4 py-1.5 text-[#0A0A0A] transition-colors hover:border-[#F45310] hover:text-[#F45310]"
          >
            Show Before (Old Way)
          </button>
          <span>Drag slider or tap a button to compare</span>
          <button
            type="button"
            onClick={() => setSplitPercent(15)}
            className="min-h-[40px] rounded-full border border-orange-200 bg-[#FFF5F0] px-4 py-1.5 text-[#F45310] transition-colors hover:bg-[#F45310] hover:text-white"
          >
            Show After (With Us)
          </button>
        </div>
      </div>
    </div>
  );
}
