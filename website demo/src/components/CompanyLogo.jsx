import { useState } from 'react';
import { siteConfig } from '../data/siteConfig';

/**
 * Displays the official Nagulan Nexus Technology logo.
 * Preserves original aspect ratio, colors, and typography with zero distortion or recoloring.
 */
export default function CompanyLogo({
  className = 'h-10 w-auto',
  containerClassName = '',
  eager = false,
  useFullBanner = false,
}) {
  const [hasError, setHasError] = useState(false);
  const logoSrc = useFullBanner ? siteConfig.logo.fullSrc : siteConfig.logo.src;

  if (hasError) {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-lg border border-dashed border-muted/40 px-4 py-2 text-xs font-medium tracking-wide text-muted ${containerClassName}`}
        role="img"
        aria-label={siteConfig.logo.alt}
      >
        {siteConfig.companyName}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center ${containerClassName}`}>
      <img
        src={logoSrc}
        alt={siteConfig.logo.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setHasError(true)}
        className={`block max-w-full object-contain ${className}`}
      />
    </div>
  );
}
