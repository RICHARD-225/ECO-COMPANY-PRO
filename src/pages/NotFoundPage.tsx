import { useRef } from 'react';
import { isRouteErrorResponse, useRouteError } from 'react-router';
import { usePageAnimations } from '../animation/usePageAnimations';
import { ButtonLink } from '../components/ui/Button';
import { Eyebrow } from '../components/ui/Typography';
import { useSeo } from '../lib/seo';

export function NotFoundPage() {
  const root = useRef<HTMLElement>(null);
  usePageAnimations(root);
  useSeo('Page introuvable', 'La page demandée n’existe pas ou a été déplacée.');

  return (
    <section ref={root} className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-navy-900 text-white">
      <div className="bg-blueprint absolute inset-0 -z-10" aria-hidden="true" />
      <p
        className="pointer-events-none absolute right-[-2vw] bottom-[-6vw] -z-10 font-display text-[38vw] leading-none font-semibold text-white/[0.04] select-none"
        aria-hidden="true"
      >
        404
      </p>
      <div className="container-site pt-36 pb-24">
        <div data-reveal>
          <Eyebrow tone="light" variant="pill">
            Erreur 404
          </Eyebrow>
        </div>
        <h1 data-split className="mt-6 max-w-2xl text-[2.6rem] leading-[1.06] font-semibold sm:text-6xl">
          Cette page n’existe pas ou a été déplacée.
        </h1>
        <div data-reveal className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/" size="lg">
            Retour à l’accueil
          </ButtonLink>
          <ButtonLink to="/contact" size="lg" variant="outline-light">
            Nous contacter
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

/** Erreur inattendue de rendu : message sobre plutôt qu'un écran blanc. */
export function RouteErrorPage() {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFoundPage />;
  return (
    <section className="flex min-h-svh items-center bg-navy-900 text-white">
      <div className="container-site">
        <h1 className="text-4xl font-semibold">Une erreur est survenue.</h1>
        <p className="mt-4 text-navy-300">Rechargez la page ou revenez à l’accueil.</p>
        <a href="/" className="mt-8 inline-block font-semibold text-leaf-400 underline underline-offset-4">
          Retour à l’accueil
        </a>
      </div>
    </section>
  );
}
