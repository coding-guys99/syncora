import { initNav } from './nav.js';
import { initStickyNavbar } from './sticky-navbar.js';
import { initSmoothScroll } from './smooth-scroll.js';
import { initRevealOnScroll } from './reveal-on-scroll.js';
import { initWaveform } from './waveform.js';
import { initHeroVisual } from './hero-visual.js';
import { initDemoSwitcher } from './demo-switcher.js';
import { initActiveSection } from './active-section.js';

window.addEventListener('DOMContentLoaded', () => {
  initNav();
  initStickyNavbar();
  initSmoothScroll();
  initRevealOnScroll();
  initWaveform();
  initHeroVisual();
  initDemoSwitcher();
  initActiveSection();
});
