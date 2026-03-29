import { $ } from './utils/dom.js';
import { STICKY_OFFSET } from './utils/constants.js';
import { throttle } from './utils/throttle.js';

export function initStickyNavbar() {
  const navbar = $('[data-navbar]');
  if (!navbar) return;

  const update = () => {
    navbar.classList.toggle('is-sticky', window.scrollY > STICKY_OFFSET);
  };

  update();
  window.addEventListener('scroll', throttle(update, 80), { passive: true });
}
