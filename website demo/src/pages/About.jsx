import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Compass, Eye, Target } from 'lucide-react';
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
                <div className="inline-flex items-center gap-2.5 rounded-full border border-orange-200 bg-[#FFF5F0] px-4 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#F45310]" aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F45310]">
                    ABOUT US
                  </span>
                </div>

                <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[#0A0A0A] sm:text-5xl lg:text-[3.5rem]">
                  Software Made{' '}
                  <span className="text-brand-gradient">Simple for Everyone.</span>
                </h1>

                <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-600 sm:text-xl">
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
                <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-[0_24px_60px_-15px_rgba(10,10,10,0.12)] sm:p-8">
                  <div className="flex items-center justify-between border-b border-neutral-200 pb-5">
                    <CompanyLogo eager className="h-10 w-auto sm:h-11" />
                    <span className="rounded-full bg-[#FFF5F0] px-3 py-1 font-mono text-xs font-bold text-[#F45310]">
                      OUR PROMISE
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      'Plain-English Guidance',
                      'Clean, Easy Screens',
                      '100% Ownership',
                      'Friendly Ongoing Help',
                    ].map((promise) => (
                      <div
                        key={promise}
                        className="flex items-center gap-2.5 rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-4"
                      >
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#F45310]" aria-hidden="true" />
                        <span className="font-display text-sm font-bold text-[#0A0A0A]">
                          {promise}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 2: COMPANY STORY */}
        <section className="border-t border-neutral-200 bg-[#FAFAFA] py-16 text-[#0A0A0A] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <SectionHeading
                  label="OUR STORY"
                  heading="Clear Technology Without the Confusion."
                  theme="light"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
                {[
                  {
                    title: 'Who We Are',
                    body: 'We are a friendly technology company helping shops, clinics, offices, and new founders get online and work faster.',
                  },
                  {
                    title: 'What We Build',
                    body: 'We build websites, mobile phone apps, and custom business software tailored around your daily tasks.',
                  },
                  {
                    title: 'How We Design',
                    body: 'We use large readable text, clear icons, and simple buttons so first-time users never feel lost.',
                  },
                  {
                    title: 'Our Promise',
                    body: 'Your business owns what we build, and we stay available to guide and support you after launch.',
                  },
                ].map((card, idx) => (
                  <motion.div
                    key={card.title}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: shouldReduceMotion ? 0 : idx * 0.06 }}
                    className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-card transition-colors hover:border-[#F45310]/50"
                  >
                    <h3 className="font-display text-lg font-bold text-[#0A0A0A]">{card.title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-neutral-600">{card.body}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: MISSION AND VISION WITH PARALLAX LAYERS */}
        <section className="about-mission-section border-t border-neutral-800 bg-[#0A0A0A] py-16 text-white sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading label="OUR GOAL" heading="Mission & Vision" theme="dark" />

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="about-mission-parallax flex flex-col justify-between rounded-3xl border border-neutral-800 bg-neutral-900 p-8 sm:p-10">
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F45310]/20 text-[#FDAA10]">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="mt-6 block font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#FDAA10]">
                    OUR MISSION
                  </span>
                  <p className="mt-4 font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
                    &ldquo;To build helpful, easy-to-use websites and software that save time and
                    help businesses grow.&rdquo;
                  </p>
                </div>
              </div>

              <div className="about-vision-parallax flex flex-col justify-between rounded-3xl border border-neutral-800 bg-neutral-900 p-8 sm:p-10">
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FDAA10]/20 text-[#FDAA10]">
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="mt-6 block font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#FDAA10]">
                    OUR VISION
                  </span>
                  <p className="mt-4 font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
                    &ldquo;To be a trusted partner that makes modern technology welcoming for every
                    person and business.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: VALUES AS HOVER-REVEAL CARDS */}
        <section className="bg-white py-16 text-[#0A0A0A] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              label="OUR VALUES"
              heading="How We Work With You"
              description="Simple promises we follow on every project."
              theme="light"
            />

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
                  className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#F45310]/50 hover:bg-white hover:shadow-card-hover"
                >
                  <span
                    className="bg-brand-gradient absolute inset-x-0 top-0 h-0.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-orange-200 bg-[#FFF5F0] text-[#F45310] transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                    <IconResolver name={value.iconName} className="h-5 w-5" />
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
        <section className="border-t border-neutral-200 bg-[#FFF5F0]/60 py-16 text-[#0A0A0A] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              label="WHAT WE HANDLE"
              heading="Everything Taken Care of in One Place"
              description="You focus on your business while we handle the screens, records, and online setup."
              theme="light"
            />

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
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-7 shadow-card"
                >
                  <div>
                    <div className="flex items-center gap-3.5">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A0A0A] text-[#FDAA10]">
                        <IconResolver name={tech.iconName} className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#0A0A0A]">
                        {tech.category}
                      </h3>
                    </div>

                    <p className="mt-4 text-base leading-relaxed text-neutral-600">{tech.summary}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-neutral-200 pt-5">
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
