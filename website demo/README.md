# Nagulan Nexus Technology Website

Modern, responsive React + Tailwind CSS website for **Nagulan Nexus Technology** ("Connecting Ideas. Building the Future.").

## Tech Stack

- React 19 + Vite
- Tailwind CSS
- React Router DOM
- Framer Motion (respects `prefers-reduced-motion`)
- Lucide React Icons

## Customizing Placeholders

1. **Company Logo**: Replace `public/images/company-logo.png` with your official logo image (PNG/SVG/WebP; update `src/data/siteConfig.js` if using a different filename). It is reused across the Navbar, Homepage Brand Identity Showcase, Footer, and browser favicon.
2. **Contact Information & Social Links**: Edit `src/data/siteConfig.js` to replace the placeholder email, phone, office address, business hours, and add real social URLs.
3. **Contact Form Backend**: The form in `src/pages/Contact.jsx` currently runs a documented placeholder validation & preview handler. Connect your preferred API endpoint or form provider inside `handleSubmit`.

## Commands

```bash
npm run dev      # Start local development server
npm run build    # Create production build in dist/
npm run preview  # Preview production build locally
```
