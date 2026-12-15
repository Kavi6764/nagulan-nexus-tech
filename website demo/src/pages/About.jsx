import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Compass, Eye, Layers, PenTool, ShieldCheck, Sparkles, Target, Users } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import MagneticButton from '../components/MagneticButton';
import CompanyLogo from '../components/CompanyLogo';
import IconResolver from '../components/IconResolver';
import { companyValuesData, technologyCategoriesData } from '../data/services';
import { isReducedMotionPreferred } from '../animations/motionSystem';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const shouldReduceMotion = useReducedMotion();
  const rootRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || isReducedMotionPreferred()) return undefined;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        gsap.to('.about-mission-parallax', {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-mission-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('.about-vision-parallax', {
          y: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-mission-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <PageTransition>
      <div ref={rootRef}>
        {/* SECTION 1: ABOUT HERO */}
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
                    ABOUT US
                  </span>
                </div>

                <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0A0A0A] sm:text-4xl lg:text-[2.75rem]">
                  Software Made{' '}
                  <span className="text-brand-gradient">Simple for Everyone.</span>
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
                  Nagulan Nexus Technology builds websites, phone apps, and business tools that are
                  easy to understand and comfortable to use every day.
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
                  <Link
                    to="/services"
                    className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#0A0A0A] px-7 py-3.5 font-display text-base font-bold text-white shadow-md transition-colors hover:bg-neutral-800 sm:w-auto"
                  >
                    See What We Build
                  </Link>
                </div>
              </motion.div>

              {/* Right Column: Visual Brand & Promise Card */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
                animate={shouldReduceMotion ? {} : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.14 }}
                className="lg:col-span-6"
              >
                <div className="relative overflow-hidden rounded-[2rem] border border-neutral-200/90 bg-white p-6 shadow-[0_24px_60px_-15px_rgba(10,10,10,0.12)] sm:p-8">
                  <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#F45310] via-[#FDAA10] to-[#F45310]" />

                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200/80 pb-4">
                    <CompanyLogo eager className="h-9 w-auto mix-blend-multiply sm:h-11" />
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-[#FFF5F0] px-3.5 py-1 font-mono text-xs font-bold text-[#F45310]">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      OUR PROMISE
                    </span>
                  </div>

                  <div className="mt-5 overflow-hidden rounded-2xl border border-orange-100 bg-[#FFF9F5]">
                    <img
                      src="/images/pages/about-team-visual.jpg"
                      alt="Friendly team collaborating around simple website and mobile app screens"
                      className="h-52 w-full object-cover object-center sm:h-56"
                      loading="eager"
                      decoding="async"
                    />
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {[
                      'Plain-English Guidance',
                      'Clean, Easy Screens',
                      '100% Ownership',
                      'Friendly Ongoing Help',
                    ].map((promise) => (
                      <div
                        key={promise}
                        className="group flex items-center gap-2.5 rounded-2xl border border-neutral-200/80 bg-[#FAFAFA] px-3.5 py-3 transition-colors hover:border-orange-200 hover:bg-[#FFF9F5]"
                      >
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-orange-200/80 bg-[#FFF5F0] text-[#F45310]">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-display text-xs font-bold text-[#0A0A0A] sm:text-sm">
                          {promise}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between rounded-2xl border border-orange-100 bg-[#FFF9F5] px-4 py-3 text-xs font-semibold text-neutral-700">
                    <span className="inline-flex items-center gap-2 text-[#0A0A0A]">
                      <Sparkles className="h-4 w-4 text-[#F45310]" aria-hidden="true" />
                      Built for Shops, Offices &amp; Teams
                    </span>
                    <span className="font-mono font-bold text-[#F45310]">100% Clear</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 2: COMPANY STORY */}
        <section className="border-t border-neutral-200 bg-[#FAFAFA] py-16 text-[#0A0A0A] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <SectionHeading
                  label="OUR STORY"
                  heading="Clear Technology Without the Confusion."
                  theme="light"
                />

                <div className="relative mt-8 overflow-hidden rounded-3xl border border-neutral-200/90 bg-white p-3 shadow-card">
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F45310] via-[#FDAA10] to-[#F45310]" />
                  <img
                    src="/images/pages/our-story-visual.jpg"
                    alt="Everyday business owners and founders using simple websites and tablets together"
                    className="aspect-[4/3] w-full rounded-2xl object-cover object-center"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
                {[
                  {
                    title: 'Who We Are',
                    body: 'We are a friendly technology company helping shops, clinics, offices, and new founders get online and work faster.',
                    Icon: Users,
                  },
                  {
                    title: 'What We Build',
                    body: 'We build websites, mobile phone apps, and custom business software tailored around your daily tasks.',
                    Icon: Layers,
                  },
                  {
                    title: 'How We Design',
                    body: 'We use large readable text, clear icons, and simple buttons so first-time users never feel lost.',
                    Icon: PenTool,
                  },
                  {
                    title: 'Our Promise',
                    body: 'Your business owns what we build, and we stay available to guide and support you after launch.',
                    Icon: ShieldCheck,
                  },
                ].map((card, idx) => {
                  const CardIcon = card.Icon;
                  return (
                    <motion.div
                      key={card.title}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                      whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ delay: shouldReduceMotion ? 0 : idx * 0.06 }}
                      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                      className="group relative overflow-hidden rounded-3xl border border-neutral-200/90 bg-white p-6 shadow-card transition-all duration-300 hover:border-[#F45310]/45 hover:shadow-card-hover"
                    >
                      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F45310] via-[#FDAA10] to-[#F45310] opacity-75 transition-opacity group-hover:opacity-100" />
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-orange-200 bg-[#FFF5F0] text-[#F45310] transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                          <CardIcon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="rounded-full bg-[#FFF5F0] px-2.5 py-0.5 font-mono text-xs font-bold text-[#F45310]">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-bold text-[#0A0A0A]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-neutral-600">{card.body}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: MISSION AND VISION WITH PARALLAX LAYERS */}
        <section className="about-mission-section border-t border-neutral-200 bg-white py-16 text-[#0A0A0A] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading label="OUR GOAL" heading="Mission & Vision" theme="light" />

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="about-mission-parallax relative flex flex-col justify-between overflow-hidden rounded-3xl border border-orange-200/80 bg-gradient-to-br from-white via-[#FFF9F5] to-[#FFF1E6] p-7 shadow-card sm:p-9">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#F45310] to-[#FDAA10]" />
                <div>
                  <div className="overflow-hidden rounded-2xl border border-orange-200/70 bg-[#FFF9F5]">
                    <img
                      src="/images/pages/mission-visual.jpg"
                      alt="Illustration of an upward orange launch path guiding clear business websites and apps"
                      className="aspect-[16/9] w-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-orange-200 bg-[#FFF5F0] text-[#F45310]">
                      <Target className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#F45310]">
                      OUR MISSION
                    </span>
                  </div>
                  <p className="mt-4 font-display text-xl font-bold leading-snug text-[#0A0A0A] sm:text-2xl">
                    &ldquo;To build helpful, easy-to-use websites and software that save time and
                    help businesses grow.&rdquo;
                  </p>
                </div>
              </div>

              <div className="about-vision-parallax relative flex flex-col justify-between overflow-hidden rounded-3xl border border-neutral-200/90 bg-gradient-to-br from-white via-[#FAFAFA] to-[#FFF5F0]/60 p-7 shadow-card sm:p-9">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#FDAA10] to-[#F45310]" />
                <div>
                  <div className="overflow-hidden rounded-2xl border border-orange-200/70 bg-[#FFF9F5]">
                    <img
                      src="/images/pages/vision-visual.jpg"
                      alt="Illustration of diverse people connected happily around simple glowing screens"
                      className="aspect-[16/9] w-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-orange-200 bg-[#FFF5F0] text-[#F45310]">
                      <Eye className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#F45310]">
                      OUR VISION
                    </span>
                  </div>
                  <p className="mt-4 font-display text-xl font-bold leading-snug text-[#0A0A0A] sm:text-2xl">
                    &ldquo;To be a trusted partner that makes modern technology welcoming for every
                    person and business.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: VALUES AS HOVER-REVEAL CARDS */}
        <section className="border-t border-neutral-200 bg-[#FAFAFA] py-16 text-[#0A0A0A] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <SectionHeading
                  label="OUR VALUES"
                  heading="How We Work With You"
                  description="Simple promises we follow on every project."
                  theme="light"
                />
              </div>
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-3xl border border-neutral-200/90 bg-white p-2.5 shadow-card">
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F45310] via-[#FDAA10] to-[#F45310]" />
                  <img
                    src="/images/pages/about-values-visual.jpg"
                    alt="Illustration of trusted partnership, clear checklist, and reliable support"
                    className="aspect-[16/9] w-full rounded-2xl object-cover object-center"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {companyValuesData.map((value, idx) => (
                <motion.div
                  key={value.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: shouldReduceMotion ? 0 : idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  className="group relative overflow-hidden rounded-3xl border border-neutral-200/90 bg-white p-7 shadow-card transition-all duration-300 hover:border-[#F45310]/45 hover:shadow-card-hover"
                >
                  <span
                    className="bg-brand-gradient absolute inset-x-0 top-0 h-1 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-orange-200 bg-[#FFF5F0] text-[#F45310] transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                      <IconResolver name={value.iconName} className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-[#FFF5F0] px-2.5 py-0.5 font-mono text-xs font-bold text-[#F45310]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold text-[#0A0A0A]">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-neutral-600">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: WHAT WE HANDLE FOR YOU */}
        <section className="border-t border-neutral-200 bg-white py-16 text-[#0A0A0A] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <SectionHeading
                  label="WHAT WE HANDLE"
                  heading="Everything Taken Care of in One Place"
                  description="You focus on your business while we handle the screens, records, and online setup."
                  theme="light"
                />
              </div>
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-3xl border border-neutral-200/90 bg-white p-2.5 shadow-card">
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F45310] via-[#FDAA10] to-[#F45310]" />
                  <img
                    src="/images/pages/about-handle-visual.jpg"
                    alt="Illustration of websites, records, cloud hosting, and connected tools in one hub"
                    className="aspect-[16/9] w-full rounded-2xl object-cover object-center"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {technologyCategoriesData.map((tech, idx) => (
                <motion.div
                  key={tech.category}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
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
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-200 bg-[#FFF5F0] text-[#F45310] transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                          <IconResolver name={tech.iconName} className="h-5 w-5" />
                        </div>
                        <h3 className="font-display text-lg font-bold text-[#0A0A0A]">
                          {tech.category}
                        </h3>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#FFF5F0] px-2.5 py-0.5 font-mono text-xs font-bold text-[#F45310]">
                        0{idx + 1}
                      </span>
                    </div>

                    <p className="mt-4 text-base leading-relaxed text-neutral-600">{tech.summary}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-neutral-200/80 pt-5">
                    {tech.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-full border border-neutral-200 bg-[#FAFAFA] px-3 py-1 text-xs font-semibold text-neutral-700"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 flex items-center gap-2 text-sm text-neutral-600">
              <Compass className="h-4 w-4 text-[#F45310]" aria-hidden="true" />
              <span>Every tool is chosen to fit your exact business goals and budget.</span>
            </div>
          </div>
        </section>

        {/* SECTION 6: CTA */}
        <CTASection
          label="LET'S TALK"
          heading="Ready to Build Something Simple & Helpful?"
          description="Tell us what you need in plain words and we will show you how to start."
          buttonText="Get Started"
          buttonTo="/contact"
        />
      </div>
    </PageTransition>
  );
}
