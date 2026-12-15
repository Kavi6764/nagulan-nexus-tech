import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Globe,
  Lightbulb,
  Loader2,
  Mail,
  MapPin,
  MessageCircleHeart,
  MessageSquare,
  PenTool,
  Phone,
  Plug,
  Send,
  Smartphone,
  Tag,
  User,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionHeading from '../components/SectionHeading';
import MagneticButton from '../components/MagneticButton';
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
  { label: 'Business Website', Icon: Globe },
  { label: 'Mobile Phone App', Icon: Smartphone },
  { label: 'Custom Business Software', Icon: Code2 },
  { label: 'Easy Screen Design', Icon: PenTool },
  { label: 'Connect Your Tools', Icon: Plug },
  { label: 'Friendly Tech Advice', Icon: Lightbulb },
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
              <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-1.5 shadow-sm">
                <LottieBadge animationData={pulseSparkLottie} className="h-4 w-4" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A]">
                  GET IN TOUCH
                </span>
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0A0A0A] sm:text-4xl lg:text-[2.75rem]">
                Tell Us Your Idea in{' '}
                <span className="text-brand-gradient">Simple Words.</span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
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

            {/* Right Column: Friendly Flat-Illustrated Support Card */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={shouldReduceMotion ? {} : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="lg:col-span-5"
            >
              <div className="relative flex flex-col items-center overflow-hidden rounded-[2rem] border border-neutral-200/90 bg-white p-6 text-center shadow-[0_24px_60px_-15px_rgba(10,10,10,0.12)] sm:p-8">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#F45310] via-[#FDAA10] to-[#F45310]" />

                <div className="w-full overflow-hidden rounded-2xl border border-orange-100 bg-[#FFF9F5]">
                  <img
                    src="/images/pages/contact-support-visual.jpg"
                    alt="Friendly Nagulan Nexus Technology support partner ready to help"
                    className="h-52 w-full object-cover object-center sm:h-56"
                    loading="eager"
                    decoding="async"
                  />
                </div>

                <p className="mt-5 font-display text-lg font-bold text-[#0A0A0A]">
                  Friendly, Plain-English Support
                </p>
                <p className="mt-1.5 text-sm text-neutral-600">
                  No technical experience needed—just tell us what you want to make easier.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-[#FFF5F0] px-3.5 py-1 text-xs font-bold text-[#F45310]">
                  <MessageCircleHeart className="h-3.5 w-3.5" aria-hidden="true" />
                  Clear &amp; Helpful Replies
                </span>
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

              <div className="mt-8 space-y-3.5">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="group flex items-center gap-4 rounded-2xl border border-neutral-200/90 bg-white p-4 shadow-card transition-all duration-200 hover:border-[#F45310]/45 hover:shadow-card-hover sm:p-5"
                    >
                      <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-200 bg-[#FFF5F0] text-[#F45310] transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                          {item.label}
                        </p>
                        <p className="mt-0.5 truncate text-sm font-semibold text-[#0A0A0A] sm:text-base">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-orange-200/80 bg-[#FFF9F5] p-5">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#F45310]">
                  What Happens Next?
                </p>
                <ul className="mt-3 space-y-2.5 text-sm font-medium text-neutral-700">
                  {[
                    'We read your note carefully in plain English',
                    'We reply with clear, friendly suggestions',
                    'Zero pressure or confusing tech talk',
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F45310]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-3xl border border-neutral-200/90 bg-white p-6 shadow-[0_20px_50px_-20px_rgba(10,10,10,0.12)] sm:p-9">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#F45310] via-[#FDAA10] to-[#F45310]" />
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200/80 pb-5">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#F45310]">
                      EASY MESSAGE FORM
                    </span>
                    <h2 className="mt-1 font-display text-2xl font-bold text-[#0A0A0A]">
                      Send Us a Message
                    </h2>
                  </div>
                  <span className="rounded-full border border-orange-200 bg-[#FFF5F0] px-3 py-1 text-xs font-bold text-[#F45310]">
                    Takes &lt; 2 mins
                  </span>
                </div>

                <div className="mt-6">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F45310] font-mono text-[11px] font-bold text-white">
                      1
                    </span>
                    <p className="text-sm font-bold text-[#0A0A0A]">
                      Step 1: Click what you need (optional):
                    </p>
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
                    {PROJECT_TOPICS.map(({ label, Icon }) => {
                      const active = selectedTopic === label;
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => handleTopicSelect(label)}
                          aria-pressed={active}
                          className={`group flex min-h-[48px] items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-left text-xs font-bold transition-all sm:text-sm ${
                            active
                              ? 'border-[#F45310] bg-[#FFF5F0] text-[#F45310] shadow-sm ring-2 ring-[#F45310]/15'
                              : 'border-neutral-200 bg-[#FAFAFA] text-[#0A0A0A] hover:border-[#F45310]/50 hover:bg-white'
                          }`}
                        >
                          <span
                            className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                              active
                                ? 'bg-brand-gradient text-white'
                                : 'border border-neutral-200 bg-white text-[#F45310]'
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="flex-1 leading-tight">{label}</span>
                          {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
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

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5 border-t border-neutral-200/80 pt-6">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0A0A0A] font-mono text-[11px] font-bold text-white">
                      2
                    </span>
                    <p className="text-sm font-bold text-[#0A0A0A]">
                      Step 2: Fill in your details:
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="mb-1.5 block text-xs font-bold text-[#0A0A0A]">
                        Your Name <span className="text-[#F45310]">*</span>
                      </label>
                      <div className="relative">
                        <User
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
                          aria-hidden="true"
                        />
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
                          placeholder="Type your name"
                          className={`min-h-[48px] w-full rounded-2xl border bg-[#FAFAFA] py-2.5 pl-10 pr-4 text-sm text-[#0A0A0A] placeholder:text-neutral-400 focus:border-[#F45310] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#F45310]/10 ${
                            errors.fullName ? 'border-red-500' : 'border-neutral-200'
                          }`}
                        />
                      </div>
                      {errors.fullName && (
                        <p id="fullName-error" className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-xs font-bold text-[#0A0A0A]">
                        Your Email <span className="text-[#F45310]">*</span>
                      </label>
                      <div className="relative">
                        <Mail
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
                          aria-hidden="true"
                        />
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
                          placeholder="name@email.com"
                          className={`min-h-[48px] w-full rounded-2xl border bg-[#FAFAFA] py-2.5 pl-10 pr-4 text-sm text-[#0A0A0A] placeholder:text-neutral-400 focus:border-[#F45310] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#F45310]/10 ${
                            errors.email ? 'border-red-500' : 'border-neutral-200'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p id="email-error" className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-xs font-bold text-[#0A0A0A]">
                        Phone Number (Optional)
                      </label>
                      <div className="relative">
                        <Phone
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
                          aria-hidden="true"
                        />
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'phone-error' : undefined}
                          placeholder="Optional phone number"
                          className={`min-h-[48px] w-full rounded-2xl border bg-[#FAFAFA] py-2.5 pl-10 pr-4 text-sm text-[#0A0A0A] placeholder:text-neutral-400 focus:border-[#F45310] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#F45310]/10 ${
                            errors.phone ? 'border-red-500' : 'border-neutral-200'
                          }`}
                        />
                      </div>
                      {errors.phone && (
                        <p id="phone-error" className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="subject" className="mb-1.5 block text-xs font-bold text-[#0A0A0A]">
                        What Do You Need? <span className="text-[#F45310]">*</span>
                      </label>
                      <div className="relative">
                        <Tag
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
                          aria-hidden="true"
                        />
                        <input
                          id="subject"
                          name="subject"
                          type="text"
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.subject)}
                          aria-describedby={errors.subject ? 'subject-error' : undefined}
                          placeholder="e.g. Business Website"
                          className={`min-h-[48px] w-full rounded-2xl border bg-[#FAFAFA] py-2.5 pl-10 pr-4 text-sm text-[#0A0A0A] placeholder:text-neutral-400 focus:border-[#F45310] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#F45310]/10 ${
                            errors.subject ? 'border-red-500' : 'border-neutral-200'
                          }`}
                        />
                      </div>
                      {errors.subject && (
                        <p id="subject-error" className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.subject}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-xs font-bold text-[#0A0A0A]">
                      Tell Us About Your Idea <span className="text-[#F45310]">*</span>
                    </label>
                    <div className="relative">
                      <MessageSquare
                        className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-neutral-400"
                        aria-hidden="true"
                      />
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        placeholder="Write a few simple words about how we can help your business..."
                        className={`w-full resize-y rounded-2xl border bg-[#FAFAFA] py-3 pl-10 pr-4 text-sm text-[#0A0A0A] placeholder:text-neutral-400 focus:border-[#F45310] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#F45310]/10 ${
                          errors.message ? 'border-red-500' : 'border-neutral-200'
                        }`}
                      />
                    </div>
                    {errors.message && (
                      <p id="message-error" className="mt-1.5 text-xs font-medium text-red-600">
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
      <section className="border-t border-neutral-200 bg-white py-16 text-[#0A0A0A] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-orange-200/80 bg-gradient-to-r from-[#FFF9F5] via-white to-[#FFF5F0] px-6 py-10 shadow-card sm:px-10 md:flex-row md:items-center lg:px-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-[#FFF5F0] px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#F45310]">
              NAGULAN NEXUS TECHNOLOGY
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0A0A0A] sm:text-3xl">
              Want to see examples first?
            </h2>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/#demo"
              className="group inline-flex min-h-[48px] items-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-3.5 font-display text-sm font-bold text-[#0A0A0A] transition-colors hover:border-[#F45310] hover:text-[#F45310]"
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
        </div>
      </section>
    </PageTransition>
  );
}
