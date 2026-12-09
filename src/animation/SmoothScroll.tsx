import Lenis from 'lenis';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { gsap, prefersReducedMotion, ScrollTrigger } from './gsap';

const LenisContext = createContext<Lenis | null>(null);

/** Défilement fluide (Lenis) synchronisé avec ScrollTrigger. Désactivé si l'utilisateur réduit les animations. */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const instance = new Lenis({ lerp: 0.11, wheelMultiplier: 1, autoRaf: false });
    instance.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  useEffect(() => {
    // Recalcule les déclencheurs une fois les polices chargées (les hauteurs de titres changent).
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

export function useLenis() {
  return useContext(LenisContext);
}

/**
 * Défile jusqu'à un élément. Le décalage (en-tête fixe, barre collante) est défini en CSS
 * via scroll-padding-top (html) et scroll-margin-top (sections) : Lenis et le navigateur les respectent tous deux.
 */
export function scrollToElement(lenis: Lenis | null, el: HTMLElement, immediate = false) {
  if (lenis) {
    lenis.scrollTo(el, { immediate, duration: 1.2 });
  } else {
    el.scrollIntoView({ behavior: immediate || prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  }
}
