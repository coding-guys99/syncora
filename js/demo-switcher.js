import { $$ } from './utils/dom.js';

const demoMap = {
  default: {
    source: './assets/videos/demo/source-video.mp4',
    voice: './assets/videos/demo/voice-input.mp4',
    output: './assets/videos/demo/final-output.mp4'
  },
  b2b: {
    source: './assets/videos/demo/demo-variant-1.mp4',
    voice: './assets/videos/demo/voice-input.mp4',
    output: './assets/videos/demo/final-output.mp4'
  },
  creator: {
    source: './assets/videos/demo/source-video.mp4',
    voice: './assets/videos/demo/voice-input.mp4',
    output: './assets/videos/demo/demo-variant-2.mp4'
  }
};

export function initDemoSwitcher() {
  const tabs = $$('[data-demo-tab]');
  const videos = $$('[data-demo-video]');
  if (!tabs.length || !videos.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((item) => item.classList.remove('is-active'));
      tab.classList.add('is-active');

      const key = tab.dataset.demoTab;
      const nextSet = demoMap[key] || demoMap.default;

      videos.forEach((video) => {
        const type = video.dataset.demoVideo;
        if (!nextSet[type]) return;
        video.src = nextSet[type];
        video.load();
        video.play().catch(() => {});
      });
    });
  });
}
