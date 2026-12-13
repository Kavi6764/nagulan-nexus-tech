import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import IconResolver from './IconResolver';
import { fadeUpVariants } from '../animations/motionSystem';

/**
 * White, Orange & Black service card with smooth 2D tilt hover effect,
 * visual banner preview, and plain-English explanation.
 */
export default function ServiceCard({ service, index = 0, className = '' }) {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef(null);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothX = useSpring(rotateX, { stiffness: 240, damping: 22 });
  const smoothY = useSpring(rotateY, { stiffness: 240, damping: 22 });

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 6);
    rotateX.set(-py * 6);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      variants={fadeUpVariants}
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView={shouldReduceMotion ? undefined : 'visible'}
      custom={Math.min(index * 0.06, 0.28)}
      viewport={{ once: true, amount: 0.15 }}
      className={className}
      style={{ perspective: 900 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={shouldReduceMotion ? undefined : { rotateX: smoothX, rotateY: smoothY }}
        className="h-full"
      >
        <Link
          to={`/services#${service.id}`}
          className="group flex h-full flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-6 text-[#0A0A0A] shadow-card transition-all duration-300 hover:border-[#F45310]/60 hover:shadow-card-hover sm:p-7"
        >
          <div>
            {service.bannerImage && (
              <div className="mb-5 overflow-hidden rounded-2xl border border-neutral-200 bg-[#0A0A0A]">
                <img
                  src={service.bannerImage}
                  alt={service.bannerAlt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
            )}

            <div className="flex items-start justify-between gap-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-orange-200 bg-[#FFF5F0] text-[#F45310] transition-all duration-300 group-hover:border-transparent group-hover:bg-brand-gradient group-hover:text-white">
                <IconResolver name={service.iconName} className="h-5 w-5" />
              </div>
              <span className="rounded-full border border-neutral-200 bg-neutral-100 px-2.5 py-1 font-mono text-xs font-semibold text-neutral-700">
                {service.code}
              </span>
            </div>

            <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#0A0A0A] transition-colors duration-200 group-hover:text-[#F45310]">
              {service.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 sm:text-base">
              {service.shortDescription}
            </p>
          </div>

          <div className="mt-7 flex items-center justify-between border-t border-neutral-200 pt-5 text-sm font-semibold">
            <span className="text-[#0A0A0A] transition-colors duration-200 group-hover:text-[#F45310]">
              See How This Helps
            </span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 text-[#0A0A0A] transition-all duration-300 group-hover:border-[#F45310] group-hover:bg-[#F45310] group-hover:text-white">
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}
