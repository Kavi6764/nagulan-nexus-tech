import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import CompanyLogo from './CompanyLogo';
import MagneticButton from './MagneticButton';
import { navLinks } from '../data/navigation';
import { siteConfig } from '../data/siteConfig';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header
      className={`glass-nav sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'border-b border-neutral-200 shadow-sm'
          : 'border-b border-neutral-200/70'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Official Company Logo */}
        <Link
          to="/"
          aria-label={`${siteConfig.companyName} — Home`}
          className="group flex shrink-0 items-center rounded-lg py-1 transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-offset-4"
        >
          <CompanyLogo eager className="h-10 w-auto sm:h-11" />
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center md:flex">
          <ul className="flex items-center gap-2 lg:gap-5">
            {navLinks.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-semibold transition-colors duration-200 ${
                      isActive ? 'text-[#0A0A0A]' : 'text-neutral-600 hover:text-[#0A0A0A]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId={shouldReduceMotion ? undefined : 'navbar-active-indicator'}
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="bg-brand-gradient absolute bottom-1 left-2 right-2 h-0.5 rounded-full"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right: CTA + Mobile Trigger */}
        <div className="flex items-center gap-3">
          <MagneticButton className="hidden md:inline-block">
            <Link
              to="/contact"
              className="bg-brand-gradient group inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 font-display text-sm font-bold text-white shadow-md transition-all duration-200 hover:shadow-brand-glow"
            >
              <span>Get Started</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-[#0A0A0A] transition-colors hover:border-[#F45310] hover:text-[#F45310] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-neutral-200 bg-white md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
              <ul className="flex flex-col gap-2">
                {navLinks.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `flex min-h-[48px] items-center justify-between rounded-xl px-4 py-3.5 font-display text-base font-semibold transition-colors ${
                          isActive
                            ? 'border border-orange-200 bg-[#FFF5F0] text-[#F45310]'
                            : 'text-neutral-700 hover:bg-neutral-100 hover:text-[#0A0A0A]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{item.label}</span>
                          {isActive && (
                            <span
                              className="h-2.5 w-2.5 rounded-full bg-[#F45310]"
                              aria-hidden="true"
                            />
                          )}
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="mt-5 border-t border-neutral-200 pt-5">
                <Link
                  to="/contact"
                  className="bg-brand-gradient flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-display text-base font-bold text-white shadow-md"
                >
                  <span>Get Started</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
