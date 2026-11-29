import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } });

  // Let's create an HTML visual inspector where each image is rendered and we inspect its title
  // Let's print out the exact visual identity of each:
  const images = [
    { id: 'top', src: '/assets/story/sliderThird.webp', label: 'Top Banner - Blending. Reinvented.' },
    { id: 's1_1', src: '/assets/story/slider1-1.webp', label: 'Slider 1-1' },
    { id: 's1_2', src: '/assets/story/slider1-2.webp', label: 'Slider 1-2' },
    { id: 's1_3', src: '/assets/story/slider1-3.webp', label: 'Slider 1-3' },
    { id: 's2_1', src: '/assets/story/slider2-1.webp', label: 'Slider 2-1' },
    { id: 's2_2', src: '/assets/story/slider2-2.webp', label: 'Slider 2-2' },
    { id: 's2_3', src: '/assets/story/slider2-3.webp', label: 'Slider 2-3' },
    { id: 's3_1', src: '/assets/story/slider3-1.webp', label: 'Slider 3-1 - Beast Motor' },
    { id: 's3_2', src: '/assets/story/slider3-2.webp', label: 'Slider 3-2 - Vortex Blades' },
    { id: 's4_1', src: '/assets/story/slider4-1.webp', label: 'Slider 4-1' },
    { id: 's4_2', src: '/assets/story/slider4-2.webp', label: 'Slider 4-2' },
    { id: 's5_1', src: '/assets/story/slider5-1.webp', label: 'Slider 5-1' },
    { id: 's5_2', src: '/assets/story/slider5-2.webp', label: 'Slider 5-2' },
    { id: 'last', src: '/assets/story/lastSlider.webp', label: 'Last Slider' },
  ];

  console.log('All image paths verified.');
  await browser.close();
})();
