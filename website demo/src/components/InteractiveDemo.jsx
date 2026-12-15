import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Globe,
  Lightbulb,
  RotateCcw,
  Smartphone,
  Sparkles,
  Store,
  Users,
} from 'lucide-react';
import LottieBadge from './animations/LottieBadge';
import { successPulseLottie } from '../animations/lottieData';

const BUSINESS_TYPES = [
  { id: 'shop', label: 'Shop or Store', icon: Store, hint: 'Sell products & track orders' },
  { id: 'service', label: 'Clinic or Service', icon: Building2, hint: 'Book visits & help customers' },
  { id: 'office', label: 'Office or Team', icon: Users, hint: 'Organize daily team work' },
  { id: 'idea', label: 'New Idea', icon: Lightbulb, hint: 'Start something brand new' },
];

const GOAL_TYPES = [
  {
    id: 'website',
    label: 'A Business Website',
    icon: Globe,
    shortHelp: 'So people can find you and contact you easily online.',
    serviceName: 'Business Website & Online Portal',
    frameLabel: 'yourbusiness.com',
  },
  {
    id: 'app',
    label: 'A Phone App',
    icon: Smartphone,
    shortHelp: 'So customers can tap, order, or book from their phone.',
    serviceName: 'Mobile Phone App',
    frameLabel: 'Mobile App Preview',
  },
  {
    id: 'records',
    label: 'Easy Records & Tools',
    icon: ClipboardCheck,
    shortHelp: 'So you stop losing paper notes and save hours every day.',
    serviceName: 'Custom Business Software',
    frameLabel: 'Daily Work Screen',
  },
];

const SAMPLE_PREVIEWS = {
  'shop-website': {
    screenTitle: 'Sample Shop Website',
    rows: ['Fresh Products Shown Clearly', 'Simple "Order or Call" Button', 'Works on Every Phone & Computer'],
    benefit: 'Customers see what you sell anytime without calling to ask prices.',
  },
  'shop-app': {
    screenTitle: 'Sample Shop Phone App',
    rows: ['1-Tap Repeat Orders', 'Order Ready Message Alerts', 'Simple Daily Sales Summary'],
    benefit: 'Regular customers buy from you in seconds right from their pocket.',
  },
  'shop-records': {
    screenTitle: 'Sample Shop Record Book',
    rows: ['Stock List Always Updated', 'Daily Bills Saved Safely', 'No More Missing Paper Slips'],
    benefit: 'Know what is in stock and what was sold in one quick glance.',
  },
  'service-website': {
    screenTitle: 'Sample Booking Website',
    rows: ['Clear Services & Hours', 'Easy Appointment Request Form', 'Map & Direct Contact Info'],
    benefit: 'People can book a visit or ask questions even after closing time.',
  },
  'service-app': {
    screenTitle: 'Sample Customer Phone App',
    rows: ['Pick a Date & Time Easily', 'Friendly Visit Reminders', 'View Past Visits Anytime'],
    benefit: 'Fewer missed appointments and happier returning customers.',
  },
  'service-records': {
    screenTitle: 'Sample Daily Schedule Tool',
    rows: ['Today’s Visitors in One List', 'Customer History Saved Safely', 'Quick Notes in Two Taps'],
    benefit: 'Your front desk stays calm and organized all day long.',
  },
  'office-website': {
    screenTitle: 'Sample Company Website',
    rows: ['Clear Story & Services', 'Simple Inquiry Form', 'Clean Look on All Screens'],
    benefit: 'Visitors understand what your company does in under 10 seconds.',
  },
  'office-app': {
    screenTitle: 'Sample Team Companion App',
    rows: ['Daily Tasks on Your Phone', 'Instant Team Updates', 'Works Anywhere on the Move'],
    benefit: 'Field staff and office staff stay on the same page effortlessly.',
  },
  'office-records': {
    screenTitle: 'Sample Team Work Dashboard',
    rows: ['All Tasks & Files in One Place', 'Automatic Status Checkmarks', 'Connects With Your Existing Tools'],
    benefit: 'Everyone sees what is done and what comes next without long meetings.',
  },
  'idea-website': {
    screenTitle: 'Sample New Idea Website',
    rows: ['Explain Your Idea Visually', 'Collect Early Sign-Ups', 'Ready to Grow With You'],
    benefit: 'Test your new business idea online quickly without wasting money.',
  },
  'idea-app': {
    screenTitle: 'Sample First-Version Phone App',
    rows: ['Simple Step-by-Step Screens', 'Easy for First-Time Users', 'Built to Add Features Later'],
    benefit: 'Put a real working app in people’s hands and learn what they love.',
  },
  'idea-records': {
    screenTitle: 'Sample Custom Idea Tool',
    rows: ['Built Around Your Exact Steps', 'Simple Buttons, Zero Clutter', 'Safe & Easy to Use Daily'],
    benefit: 'Turn your unique idea into a working tool anyone on your team can use.',
  },
};

export default function InteractiveDemo() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedBusiness, setSelectedBusiness] = useState('shop');
  const [selectedGoal, setSelectedGoal] = useState('website');

  const activeBusiness = BUSINESS_TYPES.find((b) => b.id === selectedBusiness) || BUSINESS_TYPES[0];
  const activeGoal = GOAL_TYPES.find((g) => g.id === selectedGoal) || GOAL_TYPES[0];
  const preview = SAMPLE_PREVIEWS[`${selectedBusiness}-${selectedGoal}`] || SAMPLE_PREVIEWS['shop-website'];
  const GoalIcon = activeGoal.icon;

  const handleReset = () => {
    setSelectedBusiness('shop');
    setSelectedGoal('website');
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-neutral-200/90 bg-white p-6 text-[#0A0A0A] shadow-[0_18px_45px_-20px_rgba(10,10,10,0.12)] sm:p-8 lg:p-10">
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#F45310] via-[#FDAA10] to-[#F45310]" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200/80 pb-5">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-[#FFF5F0] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F45310]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Sample Demonstration Data
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold text-[#0A0A0A]">
            Try It Yourself in 2 Clicks
          </h3>
          <p className="mt-1 text-sm text-neutral-600 sm:text-base">
            Click your business type and what you want — see a live sample screen on the right.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-neutral-300 bg-[#FAFAFA] px-4 py-2 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#F45310] hover:bg-[#FFF5F0] hover:text-[#F45310]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Reset Demo</span>
        </button>
      </div>

      {/* Main 2-Column Interactive Area */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="space-y-7 lg:col-span-7">
          {/* Step 1 */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F45310] font-mono text-xs font-bold text-white">
                1
              </span>
              <p className="font-display text-base font-bold text-[#0A0A0A]">
                Pick who you are:
              </p>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {BUSINESS_TYPES.map((item) => {
                const Icon = item.icon;
                const isSelected = selectedBusiness === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedBusiness(item.id)}
                    aria-pressed={isSelected}
                    className={`relative flex min-h-[68px] items-center gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                      isSelected
                        ? 'border-[#F45310] bg-[#FFF5F0] shadow-sm ring-2 ring-[#F45310]/15'
                        : 'border-neutral-200 bg-[#FAFAFA] hover:border-neutral-400 hover:bg-white'
                    }`}
                  >
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? 'bg-brand-gradient text-white shadow-sm'
                          : 'border border-neutral-200 bg-white text-[#0A0A0A]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 pr-5">
                      <span className="block font-display text-sm font-bold text-[#0A0A0A] sm:text-base">
                        {item.label}
                      </span>
                      <span className="block text-xs text-neutral-600">{item.hint}</span>
                    </div>
                    {isSelected && (
                      <span className="absolute right-3 top-3 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F45310] text-white">
                        <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2 */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0A0A0A] font-mono text-xs font-bold text-white">
                2
              </span>
              <p className="font-display text-base font-bold text-[#0A0A0A]">
                Pick what you need:
              </p>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {GOAL_TYPES.map((goal) => {
                const Icon = goal.icon;
                const isSelected = selectedGoal === goal.id;
                return (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => setSelectedGoal(goal.id)}
                    aria-pressed={isSelected}
                    className={`relative flex min-h-[68px] flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-all ${
                      isSelected
                        ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white shadow-md'
                        : 'border-neutral-200 bg-[#FAFAFA] text-[#0A0A0A] hover:border-neutral-400 hover:bg-white'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${
                          isSelected
                            ? 'bg-brand-gradient text-white'
                            : 'border border-neutral-200 bg-white text-[#0A0A0A]'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      {isSelected && (
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F45310] text-white">
                          <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                      )}
                    </div>
                    <span className="font-display text-sm font-bold">{goal.label}</span>
                    <span className={`text-xs leading-snug ${isSelected ? 'text-neutral-300' : 'text-neutral-600'}`}>
                      {goal.shortHelp}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Step 3 Live Visual Screen Mockup */}
        <div className="lg:col-span-5">
          <motion.div
            key={`${selectedBusiness}-${selectedGoal}`}
            initial={shouldReduceMotion ? false : { opacity: 0.7, y: 8 }}
            animate={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-orange-200/90 bg-gradient-to-b from-[#FFF9F5] to-white p-5 shadow-[0_14px_34px_-14px_rgba(244,83,16,0.16)] sm:p-6"
          >
            <div>
              {/* Preview Status Header */}
              <div className="flex items-center justify-between gap-2 pb-3">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F45310]">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F45310] font-mono text-[10px] text-white">
                    3
                  </span>
                  Example Result
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white px-2.5 py-0.5 text-xs font-semibold text-[#F45310] shadow-sm">
                  <LottieBadge animationData={successPulseLottie} className="h-4 w-4" />
                  <span>Ready Preview</span>
                </span>
              </div>

              {/* Adaptive Mini Screen Frame */}
              <div className="mt-2 overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-sm">
                {/* Mockup Top Bar (adapts per goal) */}
                <div className="flex items-center justify-between border-b border-neutral-100 bg-[#FAFAFA] px-3.5 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F45310]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FDAA10]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </div>
                  <span className="rounded-full border border-neutral-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-neutral-600">
                    {activeGoal.frameLabel}
                  </span>
                  <GoalIcon className="h-4 w-4 text-[#F45310]" aria-hidden="true" />
                </div>

                {/* Mockup Body */}
                <div className="p-4">
                  <p className="text-xs font-medium text-neutral-500">
                    For: <strong className="text-[#0A0A0A]">{activeBusiness.label}</strong> ·{' '}
                    <strong className="text-[#F45310]">{activeGoal.label}</strong>
                  </p>
                  <h4 className="mt-1 font-display text-lg font-bold text-[#0A0A0A]">
                    {preview.screenTitle}
                  </h4>

                  <div className="mt-4 space-y-2">
                    {preview.rows.map((row) => (
                      <div
                        key={row}
                        className="flex items-center gap-2.5 rounded-xl border border-neutral-200/80 bg-[#FAFAFA] px-3 py-2 text-xs font-semibold text-[#0A0A0A] sm:text-sm"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F45310]" aria-hidden="true" />
                        <span>{row}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Helper Explanation */}
              <p className="mt-4 rounded-2xl border border-orange-200/80 bg-[#FFF5F0] p-3.5 text-xs leading-relaxed text-neutral-700 sm:text-sm">
                <strong className="text-[#F45310]">How this helps:</strong> {preview.benefit}
              </p>
            </div>

            <div className="mt-5">
              <Link
                to={`/contact?service=${encodeURIComponent(activeGoal.serviceName)}`}
                className="bg-brand-gradient group flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-sm font-bold text-white shadow-md transition-transform hover:scale-[1.02]"
              >
                <span>Ask About This Solution</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
