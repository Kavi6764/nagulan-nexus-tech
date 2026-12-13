import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionHeading from '../components/SectionHeading';
import MagneticButton from '../components/MagneticButton';
import InteractiveCharacter from '../components/animations/InteractiveCharacter';
import LottieBadge from '../components/animations/LottieBadge';
import { pulseSparkLottie, successPulseLottie } from '../animations/lottieData';
import { siteConfig } from '../data/siteConfig';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

const PROJECT_TOPICS = [
  'Business Website',
  'Mobile Phone App',
  'Custom Business Software',
  'Easy Screen Design',
  'Connect Your Tools',
  'Friendly Tech Advice',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [searchParams] = useSearchParams();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [selectedTopic, setSelectedTopic] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    const serviceParam = searchParams.get('service');
    if (serviceParam) {
      setSelectedTopic(serviceParam);
      setFormData((prev) =>
        prev.subject ? prev : { ...prev, subject: `Inquiry: ${serviceParam}` }
      );
    }
  }, [searchParams]);

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic);
    setFormData((prev) => ({
      ...prev,
      subject: `Inquiry: ${topic}`,
    }));
    if (errors.subject) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated.subject;
        return updated;
      });
    }
  };

  const validate = (values) => {
    const nextErrors = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = 'Please type your name.';
    } else if (values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Your name should be at least 2 letters.';
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Please type your email address.';
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address (for example: name@email.com).';
    }

    if (values.phone.trim() && values.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a valid phone number, or leave it blank.';
    }

    if (!values.subject.trim()) {
      nextErrors.subject = 'Please pick a topic or type what you need.';
    }

    if (!values.message.trim()) {
      nextErrors.message = 'Please write a short note about how we can help.';
    } else if (values.message.trim().length < 15) {
      nextErrors.message = 'Please write at least a couple of short words (15+ characters).';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  /**
   * Preserved form submission handler (preview validation mode until backend is connected).
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus({
        type: 'error',
        message: 'Please check the boxes marked in red before sending.',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 750));

      setSubmitStatus({
        type: 'success',
        message:
          'Thank you! Your message is ready (Preview Mode: live email delivery can be connected when your site goes live).',
      });
      setFormData(INITIAL_FORM);
      setSelectedTopic('');
      setErrors({});
    } catch {
      setSubmitStatus({
        type: 'error',
        message: 'Something went wrong while sending. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactItems = [
    {
      icon: Mail,
      label: 'Email Us',
      value: siteConfig.contact.email,
    },
    {
      icon: Phone,
      label: 'Call Us',
      value: siteConfig.contact.phone,
    },
    {
      icon: MapPin,
      label: 'Visit Us',
      value: siteConfig.contact.address,
    },
    {
      icon: Clock,
      label: 'Open Hours',
      value: siteConfig.contact.businessHours,
    },
  ];

  return (
    <PageTransition>
      {/* SECTION 1: CONTACT HERO */}
      <section className="bg-cinematic-grid relative overflow-hidden bg-white pb-14 pt-12 text-[#0A0A0A] sm:pb-20 sm:pt-16 lg:pt-20">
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
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-[#FFF5F0] px-4 py-1.5">
                <LottieBadge animationData={pulseSparkLottie} className="h-4 w-4" />
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F45310]">
                  GET IN TOUCH
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[#0A0A0A] sm:text-5xl lg:text-[3.5rem]">
                Tell Us Your Idea in{' '}
                <span className="text-brand-gradient">Simple Words.</span>
              </h1>

              <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-600 sm:text-xl">
                Follow the 3 quick steps below to send us a message. We will reply with clear,
                friendly advice.
              </p>

              {/* Simple Visible Instructions Bar */}
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { num: '1', text: 'Pick what you need' },
                  { num: '2', text: 'Type name & email' },
                  { num: '3', text: 'Click Send Message' },
                ].map((step) => (
                  <div
                    key={step.num}
                    className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-[#FFF5F0] px-4 py-3.5"
                  >
                    <span className="bg-brand-gradient inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold text-white">
                      {step.num}
                    </span>
                    <span className="font-display text-sm font-bold text-[#0A0A0A]">
                      {step.text}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Column: Friendly Character Card */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={shouldReduceMotion ? {} : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="lg:col-span-5"
            >
              <div className="flex flex-col items-center rounded-3xl border border-neutral-200 bg-white p-6 text-center shadow-[0_24px_60px_-15px_rgba(10,10,10,0.12)] sm:p-8">
                <InteractiveCharacter
                  state="happy"
                  interactive
                  shirtColor="#F45310"
                  className="h-44 w-40"
                />
                <p className="mt-3 font-display text-lg font-bold text-[#0A0A0A]">
                  Friendly, Plain-English Support
                </p>
                <p className="mt-1 text-sm text-neutral-600">
                  No technical experience needed—just tell us what you want to make easier.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2 & 3: CONTACT INFORMATION + FLOATING-LABEL FORM */}
      <section className="border-t border-neutral-200 bg-[#FAFAFA] py-16 text-[#0A0A0A] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeading
                label="DIRECT CONTACT"
                heading="Ways to Reach Us"
                description="Use any of the details below, or fill out the easy form on this page."
                theme="light"
              />

              <div className="mt-8 space-y-4">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-card"
                    >
                      <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF5F0] text-[#F45310]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                          {item.label}
                        </p>
                        <p className="mt-1 text-base font-semibold text-[#0A0A0A]">{item.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card sm:p-10">
                <div className="border-b border-neutral-200 pb-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F45310]">
                    EASY MESSAGE FORM
                  </span>
                  <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
                    Send Us a Message
                  </h2>
                </div>

                <div className="mt-6">
                  <p className="text-sm font-bold text-[#0A0A0A]">
                    Step 1: Click what you need (optional):
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {PROJECT_TOPICS.map((topic) => {
                      const active = selectedTopic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => handleTopicSelect(topic)}
                          className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
                            active
                              ? 'border-[#F45310] bg-[#F45310] text-white shadow-sm'
                              : 'border-neutral-200 bg-[#FAFAFA] text-[#0A0A0A] hover:border-[#F45310] hover:text-[#F45310]'
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {submitStatus && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`mt-6 flex items-start gap-3 rounded-2xl border p-4 text-sm font-medium leading-relaxed sm:text-base ${
                      submitStatus.type === 'success'
                        ? 'border-orange-300 bg-[#FFF5F0] text-[#0A0A0A]'
                        : 'border-red-300 bg-red-50 text-red-900'
                    }`}
                  >
                    {submitStatus.type === 'success' ? (
                      <LottieBadge animationData={successPulseLottie} className="mt-0.5 h-6 w-6 shrink-0" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                    )}
                    <p>{submitStatus.message}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <div className="relative">
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                          placeholder=" "
                          className={`peer min-h-[56px] w-full rounded-xl border bg-[#FAFAFA] px-4 pb-2 pt-6 text-base text-[#0A0A0A] focus:border-[#F45310] focus:bg-white focus:outline-none ${
                            errors.fullName ? 'border-red-500' : 'border-neutral-300'
                          }`}
                        />
                        <label
                          htmlFor="fullName"
                          className="pointer-events-none absolute left-4 top-4 origin-left text-sm font-semibold text-neutral-500 transition-all duration-200 peer-focus:-translate-y-2.5 peer-focus:scale-75 peer-focus:text-[#F45310] peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:scale-75"
                        >
                          Your Name <span className="text-red-600">*</span>
                        </label>
                      </div>
                      {errors.fullName && (
                        <p id="fullName-error" className="mt-1.5 text-sm font-medium text-red-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="relative">
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          placeholder=" "
                          className={`peer min-h-[56px] w-full rounded-xl border bg-[#FAFAFA] px-4 pb-2 pt-6 text-base text-[#0A0A0A] focus:border-[#F45310] focus:bg-white focus:outline-none ${
                            errors.email ? 'border-red-500' : 'border-neutral-300'
                          }`}
                        />
                        <label
                          htmlFor="email"
                          className="pointer-events-none absolute left-4 top-4 origin-left text-sm font-semibold text-neutral-500 transition-all duration-200 peer-focus:-translate-y-2.5 peer-focus:scale-75 peer-focus:text-[#F45310] peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:scale-75"
                        >
                          Your Email <span className="text-red-600">*</span>
                        </label>
                      </div>
                      {errors.email && (
                        <p id="email-error" className="mt-1.5 text-sm font-medium text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <div className="relative">
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'phone-error' : undefined}
                          placeholder=" "
                          className={`peer min-h-[56px] w-full rounded-xl border bg-[#FAFAFA] px-4 pb-2 pt-6 text-base text-[#0A0A0A] focus:border-[#F45310] focus:bg-white focus:outline-none ${
                            errors.phone ? 'border-red-500' : 'border-neutral-300'
                          }`}
                        />
                        <label
                          htmlFor="phone"
                          className="pointer-events-none absolute left-4 top-4 origin-left text-sm font-semibold text-neutral-500 transition-all duration-200 peer-focus:-translate-y-2.5 peer-focus:scale-75 peer-focus:text-[#F45310] peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:scale-75"
                        >
                          Phone Number (Optional)
                        </label>
                      </div>
                      {errors.phone && (
                        <p id="phone-error" className="mt-1.5 text-sm font-medium text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="relative">
                        <input
                          id="subject"
                          name="subject"
                          type="text"
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.subject)}
                          aria-describedby={errors.subject ? 'subject-error' : undefined}
                          placeholder=" "
                          className={`peer min-h-[56px] w-full rounded-xl border bg-[#FAFAFA] px-4 pb-2 pt-6 text-base text-[#0A0A0A] focus:border-[#F45310] focus:bg-white focus:outline-none ${
                            errors.subject ? 'border-red-500' : 'border-neutral-300'
                          }`}
                        />
                        <label
                          htmlFor="subject"
                          className="pointer-events-none absolute left-4 top-4 origin-left text-sm font-semibold text-neutral-500 transition-all duration-200 peer-focus:-translate-y-2.5 peer-focus:scale-75 peer-focus:text-[#F45310] peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:scale-75"
                        >
                          What Do You Need? <span className="text-red-600">*</span>
                        </label>
                      </div>
                      {errors.subject && (
                        <p id="subject-error" className="mt-1.5 text-sm font-medium text-red-600">
                          {errors.subject}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="relative">
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        placeholder=" "
                        className={`peer w-full resize-y rounded-xl border bg-[#FAFAFA] px-4 pb-3 pt-7 text-base text-[#0A0A0A] focus:border-[#F45310] focus:bg-white focus:outline-none ${
                          errors.message ? 'border-red-500' : 'border-neutral-300'
                        }`}
                      />
                      <label
                        htmlFor="message"
                        className="pointer-events-none absolute left-4 top-4 origin-left text-sm font-semibold text-neutral-500 transition-all duration-200 peer-focus:-translate-y-2.5 peer-focus:scale-75 peer-focus:text-[#F45310] peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:scale-75"
                      >
                        Tell Us About Your Idea <span className="text-red-600">*</span>
                      </label>
                    </div>
                    {errors.message && (
                      <p id="message-error" className="mt-1.5 text-sm font-medium text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <p className="text-xs text-neutral-500">
                      Fields marked with <span className="text-red-600">*</span> are required.
                    </p>

                    <MagneticButton className="w-full sm:w-auto">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-brand-gradient inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full px-8 py-4 font-display text-base font-bold text-white shadow-md transition-all duration-200 hover:shadow-brand-glow disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send className="h-5 w-5" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </MagneticButton>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: ADDITIONAL CONTACT CTA */}
      <section className="border-t border-neutral-800 bg-[#0A0A0A] py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#FDAA10]">
              NAGULAN NEXUS TECHNOLOGY
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Want to see examples first?
            </h2>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/#demo"
              className="group inline-flex min-h-[48px] items-center gap-2 rounded-full border border-neutral-700 px-6 py-3.5 font-display text-sm font-bold text-white transition-colors hover:border-[#F45310] hover:text-[#FDAA10]"
            >
              <span>Try Interactive Demo</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/services"
              className="bg-brand-gradient inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 py-3.5 font-display text-sm font-bold text-white shadow-md transition-transform hover:scale-[1.02]"
            >
              <span>See What We Build</span>
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
