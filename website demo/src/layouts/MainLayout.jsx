import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CustomCursor from '../components/CustomCursor';
import { useLenis } from '../hooks/useLenis';

/**
 * Shared 2D layout shell with Lenis smooth scroll synced to GSAP ScrollTrigger,
 * crisp White, Orange & Black theme, custom cursor, Navbar, and Footer.
 */
export default function MainLayout({ children }) {
  const { pathname, hash } = useLocation();

  useLenis();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <div className="relative flex min-h-screen flex-col bg-white text-[#0A0A0A]">
      {/* Subtle warm orange ambient glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 85% 15%, rgba(244, 83, 16, 0.08), transparent 42%), radial-gradient(circle at 12% 82%, rgba(253, 170, 16, 0.07), transparent 40%)',
        }}
        aria-hidden="true"
      />

      <CustomCursor />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[160] focus:rounded-full focus:bg-[#F45310] focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />
      </div>
    </div>
  );
}
