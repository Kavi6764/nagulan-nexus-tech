/**
 * Single source of truth for scroll-driven 3D chapters, camera curves,
 * and per-route camera/color presets.
 */

export const HOME_CHAPTERS = [
  { id: 'hero', start: 0.0, end: 0.16 },
  { id: 'problem', start: 0.16, end: 0.34 },
  { id: 'solution', start: 0.34, end: 0.50 },
  { id: 'howItWorks', start: 0.50, end: 0.68 },
  { id: 'services', start: 0.68, end: 0.86 },
  { id: 'cta', start: 0.86, end: 1.0 },
];

export const CAMERA_CURVE_POINTS = [
  [0, 0.2, 6.2],    // Hero
  [-1.8, 0.9, 7.6], // Problem (pull back & tilt)
  [0.2, 0.3, 5.8],  // Solution (snap organized)
  [-2.2, 0.5, 4.6], // How It Works Station 1
  [-0.7, 0.8, 4.2], // How It Works Station 2
  [0.9, 0.4, 4.4],  // How It Works Station 3
  [2.2, 0.2, 4.8],  // How It Works Station 4
  [0.0, 0.2, 6.4],  // What We Build (Services Orbit)
  [0.0, 0.1, 2.8],  // Final CTA (Push into Core)
];

export const ROUTE_PRESETS = {
  '/': {
    cameraPos: [0, 0.2, 6.2],
    primary: '#F45310',
    secondary: '#1C8AD8',
    accent: '#FDAA10',
  },
  '/about': {
    cameraPos: [-1.2, 0.5, 6.8],
    primary: '#1C8AD8',
    secondary: '#7CC4F5',
    accent: '#FDAA10',
  },
  '/services': {
    cameraPos: [1.1, 0.3, 6.5],
    primary: '#FDAA10',
    secondary: '#F45310',
    accent: '#1C8AD8',
  },
  '/contact': {
    cameraPos: [0, -0.3, 5.6],
    primary: '#F45310',
    secondary: '#7CC4F5',
    accent: '#FDAA10',
  },
};

export const SCENE_THEME = {
  background: '#101C44',
  altSection: '#16265A',
  cardBg: '#1D3070',
  orange: '#F45310',
  gold: '#FDAA10',
  blue: '#1C8AD8',
  lightBlue: '#7CC4F5',
};
