import { motion, useReducedMotion } from 'framer-motion';
import { fadeUpVariants } from '../animations/motionSystem';

/**
 * Reusable section header in crisp White, Orange & Black.
 */
export default function SectionHeading({
  label,
  heading,
  description,
  theme = 'light',
  align = 'left',
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();
  const isDark = theme === 'dark';

  const alignClasses =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  const labelColor = isDark ? 'text-[#FDAA10]' : 'text-[#F45310]';
  const badgeBg = isDark
    ? 'border-neutral-700 bg-neutral-900'
    : 'border-orange-200 bg-[#FFF5F0]';
  const dotColor = isDark ? 'bg-[#FDAA10]' : 'bg-[#F45310]';
  const headingColor = isDark ? 'text-white' : 'text-[#0A0A0A]';
  const descColor = isDark ? 'text-neutral-300' : 'text-neutral-600';

  const content = (
    <div className={`flex max-w-3xl flex-col ${alignClasses} ${className}`}>
      {label && (
        <div
          className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 ${badgeBg}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} aria-hidden="true" />
          <span
            className={`font-mono text-[11px] font-semibold uppercase tracking-[0.16em] ${labelColor}`}
          >
            {label}
          </span>
        </div>
      )}

      <h2
        className={`font-display text-2xl font-extrabold leading-[1.12] tracking-tight sm:text-3xl lg:text-[2.2rem] ${headingColor}`}
      >
        {heading}
      </h2>

      {description && (
        <p className={`mt-3.5 max-w-2xl text-sm leading-relaxed sm:text-base ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );

  if (shouldReduceMotion) {
    return content;
  }

  return (
    <motion.div
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      {content}
    </motion.div>
  );
}
