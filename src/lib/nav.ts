/** Shared nav data. Lives here so the default chrome and the themed chrome
 *  used by /home6…/home10 don't each keep their own copy of the route list. */

export type HomeOption = { name: string; path: string; badge: string; desc: string };

export const homeOptions: HomeOption[] = [
  { name: 'Home 1', path: '/', badge: 'Mesh & Indigo', desc: 'Light canvas, live tax estimator' },
  { name: 'Home 2', path: '/home2', badge: 'Near Black', desc: 'Dense technical, hairline panels' },
  { name: 'Home 3', path: '/home3', badge: 'Forest & Lime', desc: 'Heavy display, bold fintech' },
  { name: 'Home 4', path: '/home4', badge: 'Navy & Pastel', desc: 'Warm cards, friendly advisory' },
  {
    name: 'Home 5',
    path: '/home5',
    badge: 'Mono Blocks',
    desc: 'Editorial, oversized colour blocks',
  },
  { name: 'Home 6', path: '/home6', badge: 'Monochrome', desc: 'Premium tiles, scroll-scrub zoom' },
  { name: 'Home 7', path: '/home7', badge: 'Warm Serif', desc: 'Cream canvas, calm and human' },
  { name: 'Home 8', path: '/home8', badge: 'Terminal', desc: 'Dark warm, animated aurora beams' },
  { name: 'Home 9', path: '/home9', badge: 'Carbon Grid', desc: 'Strict grid, mechanical motion' },
  { name: 'Home 10', path: '/home10', badge: 'Orbit', desc: 'Putty cream, orbital circles' },
  { name: 'Home 11', path: '/home11', badge: 'Flow Scroll', desc: 'Top-to-bottom scroll story engine' },
];

export const generalNavLinks = [
  { name: 'Services', path: '/#services' },
  { name: 'Calculators', path: '/calculators' },
  { name: 'Blog', path: '/blog' },
  { name: 'Calendar', path: '/calendar' },
  { name: 'Updates', path: '/updates' },
  { name: 'Library', path: '/library' },
  { name: 'Contact', path: '/#contact' },
];

export const homePaths = homeOptions.map((o) => o.path);
