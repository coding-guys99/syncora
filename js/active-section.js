import { $$ } from './utils/dom.js';
import { SECTION_SELECTOR } from './utils/constants.js';

export function initActiveSection() {
  const sections = $$(SECTION_SELECTOR);
  const navLinks = $$('.navbar__link');
  if (!sections.length || !navLinks.length) return;

  const map = new Map(navLinks.map((link) => [link.getAttribute('href'), link]));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => link.classList.remove('is-active'));
        const active = map.get(`#${entry.target.id}`);
        if (active) active.classList.add('is-active');
      });
    },
    { threshold: 0.45 }
  );

  sections.forEach((section) => observer.observe(section));
}
