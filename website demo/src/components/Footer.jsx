import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import CompanyLogo from './CompanyLogo';
import { footerQuickLinks, footerServiceLinks } from '../data/navigation';
import { siteConfig } from '../data/siteConfig';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-neutral-800 bg-[#0A0A0A] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm transition-transform duration-200 hover:scale-[1.02]"
            >
              <CompanyLogo className="h-10 w-auto sm:h-11" />
            </Link>

            <h2 className="mt-5 font-display text-lg font-bold tracking-tight text-white">
              {siteConfig.companyName}
            </h2>
            <p className="mt-1 font-display text-sm font-semibold text-[#FDAA10]">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-300">
              {siteConfig.positioning}
            </p>

            {siteConfig.socialLinks.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {siteConfig.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 rounded-full border border-neutral-700 px-3.5 py-1.5 text-xs font-medium text-neutral-200 transition-colors hover:border-[#F45310] hover:text-[#FDAA10]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#FDAA10]">
              Pages
            </h3>
            <ul className="mt-5 space-y-3">
              {footerQuickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-block py-1 text-sm text-neutral-300 transition-colors hover:text-[#FDAA10]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#FDAA10]">
              What We Build
            </h3>
            <ul className="mt-5 space-y-3">
              {footerServiceLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-block py-1 text-sm text-neutral-300 transition-colors hover:text-[#FDAA10]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#FDAA10]">
              How to Reach Us
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-neutral-300">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F45310]" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F45310]" aria-hidden="true" />
                <span>{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F45310]" aria-hidden="true" />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F45310]" aria-hidden="true" />
                <span>{siteConfig.contact.businessHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-neutral-800 pt-8 text-xs text-neutral-400 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.companyName}. All rights reserved.
          </p>
          <p className="font-display tracking-wide text-neutral-300">
            {siteConfig.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
