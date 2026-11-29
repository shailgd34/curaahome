import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ProductExplodedViewHandle } from './ProductExplodedView';
import { anatomyBeats, controlBeat, lastBeat, storyBeats, storyHeight, storyWidth } from './productStoryV2.data';
import type { Part } from './productStoryV2.data';

gsap.registerPlugin(ScrollTrigger);

export function useProductStoryMotion() {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  const product = useRef<ProductExplodedViewHandle>(null);
  const select = useRef<(index: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const [panelVisible, setPanelVisible] = useState(false);

  useLayoutEffect(() => {
    const root = track.current;
    const canvas = stage.current;
    const copy = caption.current;
    if (!root || !canvas || !copy) return;

    const targets = Array.from(canvas.querySelectorAll<HTMLButtonElement>('[data-hotspot]'));
    const line = canvas.querySelector<SVGPathElement>('.cps-connector');
    const dot = canvas.querySelector<SVGCircleElement>('.cps-detail-dot');
    if (!line || !dot) return;

    const scope = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add({
        desktop: '(min-width: 900px)',
        compact: '(max-width: 899px)',
        reduced: '(prefers-reduced-motion: reduce)',
      }, context => {
        const scrollDriven = context.conditions?.desktop && !context.conditions.reduced;
        const clock = { progress: 0 };
        let previous = -1;
        let wasPanelVisible: boolean | undefined;
        let trigger: ScrollTrigger | null = null;

        function render() {
          const time = clock.progress * lastBeat;
          const beat = Math.floor(time + 0.2);
          const information = storyBeats[beat];
          const phase = time - beat + 0.2;
          const showAnatomy = beat >= 1 && beat <= anatomyBeats.length;
          const showPanel = beat === controlBeat && time >= controlBeat - 0.03;
          const poses = product.current?.renderFrame(clock.progress, information.part);
          if (!poses) return;

          if (beat !== previous) {
            setActive(beat);
            previous = beat;
          }
          if (showPanel !== wasPanelVisible) {
            setPanelVisible(showPanel);
            wasPanelVisible = showPanel;
          }

          for (const target of targets) {
            const point = poses[target.dataset.hotspot as Part];
            const [x, y] = anatomyBeats[Number(target.dataset.beat) - 1].hotspot ?? [0, 0];
            target.style.left = `${(point.x + x * point.scale) / storyWidth * 100}%`;
            target.style.top = `${(point.y + y * point.scale) / storyHeight * 100}%`;
            target.hidden = !showAnatomy;
          }

          line!.style.visibility = information.part ? 'visible' : 'hidden';
          dot!.style.visibility = information.part && !showAnatomy ? 'visible' : 'hidden';
          if (information.part) {
            const point = poses[information.part];
            const [x, y] = information.hotspot ?? [0, 0];
            const endX = point.x + x * point.scale;
            const endY = point.y + y * point.scale;
            const middleY = storyHeight / 2;
            const elbow = Math.max(24, endX - 72);
            const diagonal = Math.hypot(endX - elbow, endY - middleY);
            const amount = scrollDriven ? gsap.utils.clamp(0, 1, phase * 7) : 1;
            const length = (elbow + diagonal) * amount;
            const tail = diagonal ? gsap.utils.clamp(0, 1, (length - elbow) / diagonal) : 0;
            line!.setAttribute('d', `M0 ${middleY} H${Math.min(elbow, length)} L${Math.min(elbow, length) + (endX - elbow) * tail} ${middleY + (endY - middleY) * tail}`);
            dot!.setAttribute('cx', String(endX));
            dot!.setAttribute('cy', String(endY));
          }

          const distance = time - Math.floor(time) - 0.8;
          const opacity = scrollDriven ? gsap.utils.clamp(0.32, 1, Math.abs(distance) * 5 + 0.32) : 1;
          copy!.style.opacity = String(opacity);
          copy!.style.transform = scrollDriven ? `translateY(${(1 - opacity) * (distance < 0 ? -18 : 18)}px)` : '';
        }

        const timeline = gsap.timeline({ paused: true, onUpdate: render });
        timeline.to(clock, { progress: 1, duration: lastBeat, ease: 'none' });
        if (scrollDriven) {
          trigger = ScrollTrigger.create({
            trigger: root,
            start: 'top 65px',
            end: 'bottom bottom',
            animation: timeline,
            scrub: true,
          });
        }

        // Version 02 inserts its purchase nav after the hero on the first scroll.
        let sectionTop = root.getBoundingClientRect().top + window.scrollY;
        const pageLayout = root.parentElement?.parentElement;
        const observer = trigger && pageLayout ? new ResizeObserver(() => {
          const top = root.getBoundingClientRect().top + window.scrollY;
          if (Math.abs(top - sectionTop) < 1) return;
          sectionTop = top;
          trigger?.refresh();
        }) : null;
        if (observer && pageLayout) observer.observe(pageLayout);

        select.current = index => {
          const beat = gsap.utils.clamp(0, lastBeat, index);
          if (trigger) {
            const position = trigger.start + (trigger.end - trigger.start) * beat / lastBeat;
            window.scrollTo({ top: Math.ceil(position), behavior: 'instant' });
            ScrollTrigger.update();
          } else if (context.conditions?.reduced) {
            timeline.time(beat);
          } else {
            timeline.tweenTo(beat, { duration: 0.38, ease: 'power2.inOut', overwrite: true });
          }
        };

        render();
        return () => {
          select.current = () => {};
          observer?.disconnect();
          gsap.killTweensOf(timeline);
          trigger?.kill();
          timeline.kill();
        };
      }, root);

      return () => media.revert();
    }, root);

    return () => scope.revert();
  }, []);

  return { track, stage, caption, product, select, active, panelVisible };
}
