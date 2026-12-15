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
    rotateY.set(px * 5);
    rotateX.set(-py * 5);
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
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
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
          className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-neutral-200/90 bg-white p-6 text-[#0A0A0A] shadow-card transition-all duration-300 hover:border-[#F45310]/50 hover:shadow-card-hover"
        >
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F45310] via-[#FDAA10] to-[#F45310] opacity-75 transition-opacity duration-300 group-hover:opacity-100" />

          <div>
            {service.bannerImage && (
              <div className="relative mb-5 overflow-hidden rounded-2xl border border-neutral-200/80 bg-[#FFF5F0]">
                <img
                  src={service.bannerImage}
                  alt={service.bannerAlt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute right-3 top-3 rounded-full border border-orange-200/80 bg-white/95 px-2.5 py-0.5 font-mono text-xs font-bold text-[#F45310] shadow-sm backdrop-blur-sm">
                  {service.code}
                </span>
              </div>
            )}

            <div className="flex items-center gap-3">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-200 bg-[#FFF5F0] text-[#F45310] transition-all duration-300 group-hover:border-transparent group-hover:bg-brand-gradient group-hover:text-white">
                <IconResolver name={service.iconName} className="h-5 w-5" />
              </div>
              {service.idealFor && (
                <span className="truncate rounded-full border border-neutral-200 bg-[#FAFAFA] px-3 py-1 text-xs font-semibold text-neutral-600">
                  {service.idealFor}
                </span>
              )}
            </div>

            <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[#0A0A0A] transition-colors duration-200 group-hover:text-[#F45310]">
              {service.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              {service.shortDescription}
            </p>

            {Array.isArray(service.stackTags) && service.stackTags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {service.stackTags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-neutral-200/80 bg-[#FAFAFA] px-2.5 py-1 text-[11px] font-semibold text-neutral-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-neutral-200/80 pt-4 text-sm font-semibold">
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
