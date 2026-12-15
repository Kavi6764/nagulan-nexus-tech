import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import MagneticButton from '../components/MagneticButton';
import IconResolver from '../components/IconResolver';
import {
  developmentLifecycleData,
  servicesData,
  servicesFaqData,
} from '../data/services';
import { isReducedMotionPreferred } from '../animations/motionSystem';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const shouldReduceMotion = useReducedMotion();
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const rootRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || isReducedMotionPreferred()) return undefined;

    const ctx = gsap.context(() => {
      const progressLine = el.querySelector('.journey-progress-line');
      if (progressLine) {
        gsap.fromTo(
          progressLine,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: '.journey-timeline-grid',
              start: 'top 78%',
              end: 'bottom 55%',
              scrub: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <PageTransition>
      <div ref={rootRef}>
        {/* SECTION 1: SERVICES HERO */}
        <section className="bg-cinematic-grid relative overflow-hidden bg-white pb-16 pt-12 text-[#0A0A0A] sm:pb-24 sm:pt-16 lg:pb-24 lg:pt-20">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#F45310]/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6"
              >
                <div className="inline-flex items-center gap-2.5 rounded-full border border-neutral-200 bg-white px-4 py-1.5 shadow-sm">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F45310]" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A]">
                    WHAT WE BUILD
                  </span>
                </div>

                <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0A0A0A] sm:text-4xl lg:text-[2.75rem]">
                  Helpful Digital Tools.{' '}
                  <span className="text-brand-gradient">Made Easy to Use.</span>
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
                  Explore what we can build for your business—each explained in simple words with
                  visual previews.
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <MagneticButton>
                    <Link
                      to="/contact"
                      className="bg-brand-gradient group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full px-8 py-4 font-display text-base font-bold text-white shadow-md transition-all hover:shadow-brand-glow sm:w-auto"
                    >
                      <span>Get Started</span>
                      <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </Link>
                  </MagneticButton>
                  <a
                    href="#custom-software"
                    className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#0A0A0A] px-7 py-3.5 font-display text-base font-bold text-white shadow-md transition-colors hover:bg-neutral-800 sm:w-auto"
                  >
                    Browse All 6 Options
                  </a>
                </div>
              </motion.div>

              {/* Right Column: Visual Quick-Jump Grid Card */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
                animate={shouldReduceMotion ? {} : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.14 }}
                className="lg:col-span-6"
              >
                <div className="relative overflow-hidden rounded-[2rem] border border-neutral-200/90 bg-white p-5 shadow-[0_24px_60px_-15px_rgba(10,10,10,0.12)] sm:p-7">
                  <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#F45310] via-[#FDAA10] to-[#F45310]" />

                  <div className="mb-5 overflow-hidden rounded-2xl border border-orange-100 bg-[#FFF9F5]">
                    <img
                      src="/images/pages/services-suite-visual.jpg"
                      alt="Suite of connected websites, mobile phone apps, and business dashboards"
                      className="h-44 w-full object-cover object-center sm:h-48"
                      loading="eager"
                      decoding="async"
                    />
                  </div>

                  <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#F45310]">
                    JUMP TO A SOLUTION
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {servicesData.map((service) => (
                      <a
                        key={service.id}
                        href={`#${service.id}`}
                        className="group flex min-h-[56px] items-center gap-3 rounded-2xl border border-neutral-200/90 bg-[#FAFAFA] px-4 py-3 text-sm font-bold text-[#0A0A0A] transition-all hover:border-[#F45310]/60 hover:bg-[#FFF5F0] hover:text-[#F45310]"
                      >
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-orange-100 bg-white text-[#F45310] shadow-sm transition-colors group-hover:border-transparent group-hover:bg-brand-gradient group-hover:text-white">
                          <IconResolver name={service.iconName} className="h-4 w-4" />
                        </span>
                        <span className="leading-snug">{service.title}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 2: DETAILED SERVICE CARDS */}
        <section className="border-t border-neutral-200 bg-[#FAFAFA] py-16 text-[#0A0A0A] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              label="OUR SERVICES"
              heading="Pick What Fits Your Needs"
              description="Click any button below to ask us about that option."
              theme="light"
            />

            <div className="mt-12 space-y-10">
              {servicesData.map((service, idx) => (
                <motion.article
                  key={service.id}
                  id={service.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="relative scroll-mt-28 overflow-hidden rounded-3xl border border-neutral-200/90 bg-white shadow-card transition-all duration-300 hover:border-[#F45310]/45"
                >
                  <div className="h-1 w-full bg-gradient-to-r from-[#F45310] via-[#FDAA10] to-[#F45310]" />
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Left / Primary Content */}
                    <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
                      <div className="flex items-center gap-4">
                        <div className="bg-brand-gradient inline-flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-sm">
                          <IconResolver name={service.iconName} className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                          OPTION {service.code}
                        </span>
                      </div>

                      <h2 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#0A0A0A] sm:text-3xl">
                        {service.title}
                      </h2>

                      <p className="mt-4 text-base leading-relaxed text-neutral-600 sm:text-lg">
                        {service.detailedDescription}
                      </p>

                      <div className="mt-7">
                        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-neutral-500">
                          How This Helps You
                        </h3>
                        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {service.benefits.map((benefit) => (
                            <li
                              key={benefit}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-800 sm:text-base"
                            >
                              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFF5F0] text-[#F45310]">
                                <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                              </span>
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-8 border-t border-neutral-200 pt-7">
                        <MagneticButton>
                          <Link
                            to={`/contact?service=${encodeURIComponent(service.title)}`}
                            className="bg-brand-gradient group inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-7 py-3.5 font-display text-sm font-bold text-white shadow-md sm:text-base"
                          >
                            <span>Ask About {service.title}</span>
                            <ArrowUpRight
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </MagneticButton>
                      </div>
                    </div>

                    {/* Right / Visual Banner + Plain Summary Panel */}
                    <div className="flex flex-col justify-between border-t border-neutral-200 bg-[#FFF5F0]/50 p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
                      <div>
                        <div className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-[#FFF5F0] shadow-md">
                          <img
                            src={service.bannerImage}
                            alt={service.bannerAlt}
                            loading="lazy"
                            decoding="async"
                            className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                          <div
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/75 via-transparent to-transparent"
                            aria-hidden="true"
                          />
                          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 px-4 py-3">
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FDAA10]">
                              OPTION {service.code}
                            </span>
                            <span className="rounded-full border border-white/25 bg-[#0A0A0A]/80 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                              {service.idealFor}
                            </span>
                          </div>
                        </div>

                        <div className="mt-6 flex items-start gap-3.5">
                          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-200 bg-white text-[#F45310]">
                            <IconResolver name={service.iconName} className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#F45310]">
                              MAIN GOAL
                            </p>
                            <p className="mt-0.5 font-display text-base font-bold text-[#0A0A0A]">
                              {service.focusArea}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
                          <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                            What You Receive
                          </p>
                          <ul className="mt-3 space-y-2.5">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-center gap-2.5 text-sm font-medium text-neutral-800"
                              >
                                <span
                                  className="h-2 w-2 shrink-0 rounded-full bg-[#F45310]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {service.stackTags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-semibold text-neutral-700"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-neutral-200 pt-4 text-xs font-semibold text-neutral-600">
                        <span>You Own Everything</span>
                        <span className="inline-flex items-center gap-1.5 text-[#F45310]">
                          <span className="h-2 w-2 rounded-full bg-[#F45310]" />
                          Ready to Start (0{idx + 1})
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: SCROLL-DRAWN JOURNEY TIMELINE (WHITE, ORANGE & BLACK) */}
        <section className="border-t border-neutral-200 bg-[#FAFAFA] py-16 text-[#0A0A0A] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              label="STEP BY STEP"
              heading="How We Build Your Project From Day One"
              description="Clear, friendly steps so you always know what is happening."
              theme="light"
            />

            <div className="mt-10 h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
              <div className="journey-progress-line bg-brand-gradient h-full w-full origin-left rounded-full" />
            </div>

            <div className="journey-timeline-grid mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {developmentLifecycleData.map((item, idx) => (
                <motion.div
                  key={item.stage}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: shouldReduceMotion ? 0 : idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-neutral-200/90 bg-white p-7 shadow-card transition-all duration-300 hover:border-[#F45310]/45 hover:shadow-card-hover"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F45310] via-[#FDAA10] to-[#F45310] opacity-75 transition-opacity group-hover:opacity-100" />
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#FFF5F0] px-3 py-1 font-mono text-xs font-bold text-[#F45310]">
                        Step {item.stage}
                      </span>
                      {idx < developmentLifecycleData.length - 1 && (
                        <ArrowRight className="h-4 w-4 text-[#F45310]/70" aria-hidden="true" />
                      )}
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#0A0A0A]">{item.title}</h3>
                    <p className="mt-2.5 text-base leading-relaxed text-neutral-600">{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: SIMPLE FAQ ACCORDION */}
        <section className="bg-white py-16 text-[#0A0A0A] sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              label="COMMON QUESTIONS"
              heading="Simple Answers to Common Questions"
              theme="light"
              align="center"
            />

            <div className="mt-12 space-y-4">
              {servicesFaqData.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.question}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'border-[#F45310] bg-[#FFF5F0]'
                        : 'border-neutral-200 bg-[#FAFAFA] hover:border-neutral-300'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-display text-base font-bold text-[#0A0A0A] sm:text-lg">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#F45310] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                          animate={
                            shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }
                          }
                          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.24 }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-5 text-base leading-relaxed text-neutral-700">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 5: CTA */}
        <CTASection
          label="READY TO START?"
          heading="Tell Us What You Want to Build."
          description="Share your idea in everyday words and we will guide you from start to finish."
          buttonText="Get Started"
          buttonTo="/contact"
        />
      </div>
    </PageTransition>
  );
}
