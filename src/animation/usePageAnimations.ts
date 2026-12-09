import type { RefObject } from 'react';
import { gsap, MOTION_OK, ScrollTrigger, SplitText, useGSAP } from './gsap';

const ENTER_DELAY = 0.55;

/**
 * Animations déclaratives pilotées par attributs data-* dans le périmètre `scope` :
 *  - data-split           titre révélé ligne par ligne (SplitText + masque)
 *  - data-reveal          apparition en fondu vers le haut (par lots)
 *  - data-reveal-image    image révélée par un rideau + léger dézoom
 *  - data-parallax="12"   déplacement vertical lié au scroll (en % de la hauteur)
 *  - data-draw            ligne qui se trace horizontalement au scroll
 *  - data-delay="0.2"     délai optionnel (split / reveal-image)
 *
 * Sans préférence de mouvement réduit uniquement ; sinon le contenu reste statique et visible.
 */
export function usePageAnimations(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      // Les éléments visibles dès l'arrivée attendent la fin du rideau de transition.
      const mountedAt = performance.now();
      const enterDelay = () => (performance.now() - mountedAt < 900 ? ENTER_DELAY : 0);

      mm.add(MOTION_OK, () => {
        q('[data-split]').forEach((el: HTMLElement) => {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'split-line',
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.15,
                stagger: 0.09,
                delay: Number(el.dataset.delay ?? 0) + enterDelay(),
                scrollTrigger: { trigger: el, start: 'top 90%', once: true },
              }),
          });
        });

        const reveals = q('[data-reveal]');
        if (reveals.length) {
          gsap.set(reveals, { autoAlpha: 0, y: 36 });
          ScrollTrigger.batch(reveals, {
            start: 'top 92%',
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.09, delay: enterDelay(), overwrite: true }),
          });
        }

        q('[data-reveal-image]').forEach((el: HTMLElement) => {
          const media = el.querySelector('img, video');
          const tl = gsap.timeline({ paused: true });
          tl.fromTo(
            el,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' },
          );
          ScrollTrigger.create({
            trigger: el,
            start: 'top 88%',
            once: true,
            onEnter: () => {
              gsap.delayedCall(Number(el.dataset.delay ?? 0) + enterDelay(), () => {
                tl.play();
              });
            },
          });
          if (media) tl.from(media, { scale: 1.22, duration: 1.6, ease: 'expo.out' }, 0.15);
        });

        q('[data-parallax]').forEach((el: HTMLElement) => {
          const amount = Number(el.dataset.parallax || 10);
          gsap.fromTo(
            el,
            { yPercent: -amount / 2 },
            {
              yPercent: amount / 2,
              ease: 'none',
              scrollTrigger: {
                trigger: el.parentElement ?? el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        });

        q('[data-draw]').forEach((el: HTMLElement) => {
          gsap.fromTo(
            el,
            { scaleX: 0, transformOrigin: 'left center' },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 45%', scrub: 0.6 },
            },
          );
        });
      });

      return () => mm.revert();
    },
    { scope },
  );
}
