import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import MainLayout from './layouts/MainLayout';
import Preloader from './components/Preloader';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Contact = lazy(() => import('./pages/Contact'));

const ROUTE_META = {
  '/': {
    title: 'Nagulan Nexus Technology | Connecting Ideas. Building the Future.',
    description:
      'Nagulan Nexus Technology builds simple, modern websites, phone apps, and custom software that anyone can use comfortably.',
  },
  '/about': {
    title: 'About Us | Nagulan Nexus Technology',
    description:
      'Learn about Nagulan Nexus Technology, our story, values, and how we make modern software simple for everyone.',
  },
  '/services': {
    title: 'What We Build | Nagulan Nexus Technology',
    description:
      'Explore business websites, mobile phone apps, custom software, easy screen design, connected tools, and friendly tech advice.',
  },
  '/contact': {
    title: 'Contact | Nagulan Nexus Technology',
    description:
      'Send a quick message to Nagulan Nexus Technology in plain English to start your website, app, or software project.',
  },
};

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 text-sm font-semibold text-slate-400">
      Loading page...
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    const meta = ROUTE_META[location.pathname] || ROUTE_META['/'];
    document.title = meta.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [location.pathname]);

  return (
    <MainLayout>
      <Suspense fallback={<RouteFallback />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </Suspense>
    </MainLayout>
  );
}

export default function App() {
  return (
    <>
      <Preloader />
      <AnimatedRoutes />
    </>
  );
}
