import { useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../animation/gsap';
import { scrollToElement, SmoothScrollProvider, useLenis } from '../animation/SmoothScroll';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { LogoMark } from '../components/ui/Logo';

/** Transition entre pages : un rideau navy se retire, puis le contenu apparaît. Gère aussi le scroll et les ancres. */
function RouteTransition() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;
  const curtain = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const prevPath = useRef<string | null>(null);

  useLayoutEffect(() => {
    const isFirst = first.current;
    first.current = false;
    const lenis = lenisRef.current;

    // Ancre sur la même page : simple défilement, sans rideau.
    if (prevPath.current === pathname) {
      const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) scrollToElement(lenis, target);
      return;
    }
    prevPath.current = pathname;

    // En développement, React StrictMode monte puis démonte immédiatement
    // les effets une première fois. Si l'animation est tuée à ce moment-là,
    // le rideau ne doit pas rester affiché au-dessus de la page.
    let transitionStarted = true;
    let transitionCompleted = false;

    // Position de scroll : haut de page, ou ancre éventuelle.
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);

    // Le défilement vers l'ancre est lancé APRÈS le recalcul de ScrollTrigger :
    // un refresh pendant l'animation de Lenis l'interromprait à mi-course.
    const settle = (immediate: boolean) => {
      ScrollTrigger.refresh();
      if (!hash) return;
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) scrollToElement(lenisRef.current, target, immediate);
    };

    const el = curtain.current;
    if (!el || prefersReducedMotion()) {
      if (el) el.style.display = 'none';
      const frame = requestAnimationFrame(() => settle(true));
      return () => {
        transitionStarted = false;
        cancelAnimationFrame(frame);
        if (el) el.style.display = 'none';
      };
    }

    const tl = gsap.timeline({
      onComplete: () => {
        transitionCompleted = true;
        settle(isFirst);
      },
    });
    tl.set(el, { display: 'flex', yPercent: 0 })
      .fromTo(el.firstElementChild, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.35 })
      .to(el, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, isFirst ? 0.45 : 0.2)
      .set(el, { display: 'none' });

    return () => {
      tl.kill();
      if (transitionStarted && !transitionCompleted) {
        prevPath.current = null;
        first.current = isFirst;
      }
      el.style.display = 'none';
      el.style.removeProperty('transform');
      if (el.firstElementChild instanceof HTMLElement) {
        el.firstElementChild.style.removeProperty('opacity');
        el.firstElementChild.style.removeProperty('transform');
      }
    };
  }, [pathname, hash]);

  return (
    <div
      ref={curtain}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] hidden items-center justify-center bg-navy-950"
    >
      <LogoMark tone="light" className="h-14 w-14" />
    </div>
  );
}

export function RootLayout() {
  return (
    <SmoothScrollProvider>
      <a
        href="#contenu"
        className="sr-only z-[70] rounded-full bg-white px-5 py-3 text-sm font-semibold text-navy-900 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Aller au contenu
      </a>
      <Header />
      <RouteTransition />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
