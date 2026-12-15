import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  PlayCircle,
  XCircle,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import LogoShowcase from '../components/LogoShowcase';
import MarqueeStrip from '../components/MarqueeStrip';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import InteractiveDemo from '../components/InteractiveDemo';
import MagneticButton from '../components/MagneticButton';
import IconResolver from '../components/IconResolver';
import {
  isReducedMotionPreferred,
  splitTextContainer,
  splitTextWord,
} from '../animations/motionSystem';
import {
  ProblemCartoonIllustration,
  ProcessStepIllustration,
  SolutionVisualIllustration,
} from '../components/illustrations/StoryIllustrations';
import FloatingScreensFallback from '../components/three/FloatingScreensFallback';
import {
  gettingStartedStepsData,
  servicesData,
  workingProcessData,
} from '../data/services';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const shouldReduceMotion = useReducedMotion();
  const pageRef = useRef(null);

  useEffect(() => {
    const el = pageRef.current;
    if (!el || isReducedMotionPreferred()) return undefined;

    const ctx = gsap.context(() => {
      gsap.to('.hero-parallax-orb', {
        y: 65,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section-root',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      const lineEl = el.querySelector('.how-connector-line');
      if (lineEl) {
        const length = lineEl.getTotalLength();
        gsap.set(lineEl, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(lineEl, {
          strokeDashoffset: 0,
          duration: 1.3,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.how-it-works-grid',
            start: 'top 78%',
            once: true,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, []);

  const heroFade = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* SECTION 1: HERO INTRODUCTION (WHITE, ORANGE & BLACK) */}
        <section className="hero-section-root bg-cinematic-grid relative overflow-hidden bg-white pb-16 pt-12 text-[#0A0A0A] sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
          <div
            className="hero-parallax-orb pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#F45310]/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <motion.div
                  {...heroFade(0)}
                  className="inline-flex items-center gap-2.5 rounded-full border border-neutral-200 bg-white px-4 py-1.5 shadow-sm"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F45310]" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                    Nagulan Nexus Technology
                  </span>
                </motion.div>

                <motion.h1
                  variants={shouldReduceMotion ? undefined : splitTextContainer}
                  initial={shouldReduceMotion ? false : 'hidden'}
                  animate={shouldReduceMotion ? undefined : 'visible'}
                  className="mt-5 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0A0A0A] sm:text-4xl lg:text-[2.75rem]"
                >
                  {['We', 'Turn', 'Your', 'Ideas', 'Into'].map((word) => (
                    <motion.span
                      key={word}
                      variants={shouldReduceMotion ? undefined : splitTextWord}
                      className="mr-3 inline-block"
                    >
                      {word}
                    </motion.span>
                  ))}
                  {['Easy', 'Websites', '&', 'Apps.'].map((word) => (
                    <motion.span
                      key={word}
                      variants={shouldReduceMotion ? undefined : splitTextWord}
                      className="text-brand-gradient mr-3 inline-block"
                    >
                      {word}
                    </motion.span>
                  ))}
                </motion.h1>

                <motion.p
                  {...heroFade(0.22)}
                  className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg"
                >
                  Simple, helpful software for shops, offices, and growing businesses—made so anyone
                  can use it comfortably.
                </motion.p>

                <motion.div
                  {...heroFade(0.3)}
                  className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center"
                >
                  <MagneticButton>
                    <Link
                      to="/contact"
                      className="bg-brand-gradient group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full px-8 py-4 font-display text-base font-bold text-white shadow-md transition-all duration-200 hover:shadow-brand-glow sm:w-auto"
                    >
                      <span>Get Started</span>
                      <ArrowUpRight
                        className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </MagneticButton>

                  <MagneticButton>
                    <a
                      href="#how-it-works"
                      className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#0A0A0A] px-7 py-3.5 font-display text-base font-bold text-white shadow-md transition-all duration-200 hover:bg-neutral-800 sm:w-auto"
                    >
                      <PlayCircle className="h-5 w-5 text-[#F45310]" aria-hidden="true" />
                      <span>See How It Works</span>
                    </a>
                  </MagneticButton>
                </motion.div>
              </div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
                animate={shouldReduceMotion ? {} : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.16 }}
                className="lg:col-span-6"
              >
                <FloatingScreensFallback />
              </motion.div>
            </div>
          </div>
        </section>

        {/* MARQUEE STRIP + ANIMATED COUNTERS */}
        <MarqueeStrip />

        {/* SECTION 2: THE PROBLEM */}
        <section className="relative bg-[#FAFAFA] py-16 text-[#0A0A0A] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <ProblemCartoonIllustration />
              </div>

              <div className="lg:col-span-6">
                <SectionHeading
                  label="THE PROBLEM"
                  heading="Paperwork & Scattered Messages Slow Everyone Down."
                  description="Many business owners still write bills by hand, search through old notebooks, and answer the same calls all day."
                  theme="light"
                />

                <ul className="mt-8 space-y-4">
                  {[
                    'Paper slips and sticky notes get lost easily.',
                    'Repeating the same work by hand wastes hours.',
                    'Customers cannot check your business online anytime.',
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-3.5 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm"
                    >
                      <XCircle className="h-6 w-6 shrink-0 text-[#F45310]" aria-hidden="true" />
                      <span className="text-base font-medium text-[#0A0A0A]">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: OUR SOLUTION */}
        <section className="relative border-t border-neutral-200 bg-white py-16 text-[#0A0A0A] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="order-2 lg:order-1 lg:col-span-6">
                <SectionHeading
                  label="OUR SOLUTION"
                  heading="One Clear Screen That Keeps Everything Organized."
                  description="Nagulan Nexus Technology builds easy websites, phone apps, and business tools tailored around your daily work."
                  theme="light"
                />

                <ul className="mt-8 space-y-4">
                  {[
                    'Big, clear buttons with icons anyone can understand.',
                    'All your orders, bookings, and records kept safely together.',
                    'Built around your exact business—not complicated templates.',
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-3.5 rounded-2xl border border-orange-200 bg-[#FFF5F0] p-4"
                    >
                      <CheckCircle2
                        className="h-6 w-6 shrink-0 text-[#F45310]"
                        aria-hidden="true"
                      />
                      <span className="text-base font-medium text-[#0A0A0A]">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-6">
                <SolutionVisualIllustration />
              </div>
            </div>
          </div>
        </section>

        {/* BRAND IDENTITY SHOWCASE */}
        <LogoShowcase />

        {/* SECTION 4: HOW IT WORKS */}
        <section
          id="how-it-works"
          className="relative scroll-mt-24 bg-[#FAFAFA] py-16 text-[#0A0A0A] sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <SectionHeading
                label="HOW IT WORKS"
                heading="4 Simple Steps From Idea to Working App"
                description="You do not need any technical knowledge. We guide you visually at every step."
                theme="light"
                align="center"
              />
            </div>

            <div className="how-it-works-grid relative mt-14">
              <svg
                viewBox="0 0 1000 40"
                className="pointer-events-none absolute left-10 right-10 top-12 hidden h-10 w-[calc(100%-5rem)] lg:block"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M20 20 H980"
                  stroke="#F45310"
                  strokeOpacity="0.4"
                  strokeWidth="2.5"
                  className="how-connector-line"
                />
              </svg>

              <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {workingProcessData.map((item, idx) => (
                  <motion.div
                    key={item.step}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: shouldReduceMotion ? 0 : idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative flex flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-6 shadow-card"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="bg-brand-gradient inline-flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-bold text-white">
                          {item.step}
                        </span>

                        {idx < workingProcessData.length - 1 && (
                          <motion.span
                            animate={shouldReduceMotion ? undefined : { x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="hidden text-[#F45310] lg:inline-flex"
                            aria-hidden="true"
                          >
                            <ArrowRight className="h-5 w-5" />
                          </motion.span>
                        )}
                      </div>

                      <div className="my-4 rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-2">
                        <ProcessStepIllustration stepNumber={item.step} />
                      </div>

                      <h3 className="font-display text-xl font-bold text-[#0A0A0A]">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
                        {item.description}
                      </p>
                    </div>

                    {idx < workingProcessData.length - 1 && (
                      <div
                        className="mt-4 flex justify-center text-[#F45310] lg:hidden"
                        aria-hidden="true"
                      >
                        <ArrowDown className="h-5 w-5" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: WHAT WE BUILD (BENTO GRID) */}
        <section className="relative border-t border-neutral-200 bg-white py-16 text-[#0A0A0A] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                label="WHAT WE BUILD"
                heading="Tools Made for Everyday People"
                description="Pick what fits your business best. Each solution is explained simply with visual previews."
                theme="light"
              />
              <Link
                to="/services"
                className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 font-display text-base font-bold text-[#F45310] underline decoration-[#F45310]/40 underline-offset-8 transition-colors hover:text-[#0A0A0A]"
              >
                <span>See All Details</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {servicesData.map((service, idx) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  index={idx}
                />
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: INTERACTIVE BEFORE AND AFTER DRAG SLIDER */}
        <section className="relative border-t border-neutral-200 bg-[#FAFAFA] py-16 text-[#0A0A0A] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <SectionHeading
                label="BEFORE & AFTER"
                heading="Compare the Old Way vs. With Us"
                description="See how daily work becomes calmer and faster when everything lives on one clear screen."
                theme="light"
                align="center"
              />
            </div>

            <BeforeAfterSlider />
          </div>
        </section>

        {/* SECTION 7: INTERACTIVE GUIDED DEMO */}
        <section id="demo" className="relative scroll-mt-24 border-t border-neutral-200 bg-white py-16 text-[#0A0A0A] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <SectionHeading
                label="INTERACTIVE GUIDE"
                heading="See What We Can Build for You"
                description="Click the options below to explore a sample preview. You can reset anytime."
                theme="light"
                align="center"
              />
            </div>

            <InteractiveDemo />
          </div>
        </section>

        {/* SECTION 8: GETTING STARTED + FINAL CTA */}
        <section className="relative border-t border-neutral-200 bg-[#FAFAFA] py-16 text-[#0A0A0A] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <SectionHeading
                label="GETTING STARTED"
                heading="Start in 4 Easy Steps"
                description="Sending us a message takes less than 2 minutes."
                theme="light"
                align="center"
              />
            </div>

            <div className="relative mt-12">
              <div
                className="pointer-events-none absolute left-10 right-10 top-11 hidden h-0.5 bg-gradient-to-r from-[#F45310]/20 via-[#F45310]/50 to-[#FDAA10]/20 lg:block"
                aria-hidden="true"
              />
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {gettingStartedStepsData.map((item, idx) => (
                  <motion.div
                    key={item.step}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: shouldReduceMotion ? 0 : idx * 0.07 }}
                    whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-neutral-200/90 bg-white p-6 shadow-card transition-all duration-300 hover:border-[#F45310]/45 hover:shadow-card-hover"
                  >
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F45310] via-[#FDAA10] to-[#F45310] opacity-75 transition-opacity group-hover:opacity-100" />
                    <div>
                      <div className="flex w-full items-center justify-between">
                        <span className="bg-brand-gradient inline-flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-bold text-white shadow-sm">
                          0{item.step}
                        </span>
                        {idx < gettingStartedStepsData.length - 1 ? (
                          <ArrowRight
                            className="hidden h-5 w-5 text-[#F45310]/70 transition-transform group-hover:translate-x-0.5 lg:block"
                            aria-hidden="true"
                          />
                        ) : (
                          <span className="rounded-full border border-orange-200 bg-[#FFF5F0] px-2.5 py-0.5 text-[11px] font-bold text-[#F45310]">
                            Ready
                          </span>
                        )}
                      </div>

                      <div className="mt-5 flex h-20 items-center justify-center rounded-2xl border border-orange-100/80 bg-[#FFF9F5] transition-colors group-hover:bg-[#FFF5F0]">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-200/80 bg-white text-[#F45310] shadow-sm transition-transform duration-300 group-hover:scale-110">
                          <IconResolver name={item.iconName} className="h-6 w-6" />
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-xl font-bold text-[#0A0A0A]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                        {item.description}
                      </p>
                    </div>

                    {idx < gettingStartedStepsData.length - 1 && (
                      <div
                        className="mt-4 flex justify-center text-[#F45310] lg:hidden"
                        aria-hidden="true"
                      >
                        <ArrowDown className="h-5 w-5" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* White, Orange & Black Final CTA */}
            <div className="relative mt-14 overflow-hidden rounded-3xl border border-orange-200/80 bg-gradient-to-br from-white via-[#FFF9F5] to-[#FFF1E6] px-6 py-12 text-center text-[#0A0A0A] shadow-[0_20px_50px_-20px_rgba(244,83,16,0.2)] sm:px-12 sm:py-16">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#F45310] via-[#FDAA10] to-[#F45310]" />
              <div
                className="pointer-events-none absolute left-1/2 top-0 h-48 w-96 -translate-x-1/2 rounded-full bg-[#F45310]/10 blur-3xl"
                aria-hidden="true"
              />
              <h2 className="relative font-display text-2xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-4xl">
                Ready to Make Your Work{' '}
                <span className="text-brand-gradient">Simple &amp; Fast?</span>
              </h2>
              <p className="relative mx-auto mt-3.5 max-w-xl text-sm text-neutral-600 sm:text-base">
                Tell us what you need in everyday words and we will show you a clear plan.
              </p>
              <div className="relative mt-8 flex flex-wrap justify-center gap-4">
                <MagneticButton>
                  <Link
                    to="/contact"
                    className="bg-brand-gradient group inline-flex min-h-[54px] items-center gap-3 rounded-full px-9 py-3.5 font-display text-base font-bold text-white shadow-lg transition-transform hover:scale-[1.03] hover:shadow-brand-glow"
                  >
                    <span>Get Started Now</span>
                    <ArrowUpRight
                      className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </MagneticButton>
                <Link
                  to="/services"
                  className="inline-flex min-h-[54px] items-center gap-2 rounded-full border border-neutral-300 bg-white px-8 py-3.5 font-display text-base font-bold text-[#0A0A0A] shadow-sm transition-colors hover:border-[#0A0A0A] hover:bg-neutral-50"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
