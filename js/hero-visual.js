import { $ } from './utils/dom.js';

export function initHeroVisual() {
  const box = $('[data-tracking-box]');
  if (!box) return;

  let tick = 0;
  const animate = () => {
    tick += 0.02;
    const x = Math.sin(tick) * 4;
    const y = Math.cos(tick * 1.3) * 3;
    box.style.transform = `translate(${x}px, ${y}px)`;
    requestAnimationFrame(animate);
  };

  requestAnimationFrame(animate);
}
