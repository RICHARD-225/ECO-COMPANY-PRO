import { Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { site } from '../../content/site';
import { ButtonLink } from '../ui/Button';
import { LogoMark } from '../ui/Logo';
import { Eyebrow } from '../ui/Typography';

type Action = { label: string; to: string };

/** Grand appel à l'action de fin de page. */
export function CtaBand({
  eyebrow = 'Parlons de votre projet',
  title,
  text,
  primary = { label: 'Discuter d’un projet', to: '/contact' },
  secondary,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  primary?: Action;
  /** Par défaut : appel direct. */
  secondary?: Action;
}) {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-site">
        <div
          data-reveal
          className="relative isolate overflow-hidden rounded-[28px] bg-navy-900 px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-20 lg:py-24"
        >
          <div className="bg-blueprint absolute inset-0 -z-10" aria-hidden="true" />
          <div
            className="absolute -bottom-40 -left-24 -z-10 h-[420px] w-[420px] rounded-full bg-leaf-500/25 blur-[110px]"
            aria-hidden="true"
          />
          <LogoMark
            tone="light"
            className="pointer-events-none absolute -top-16 -right-16 -z-10 h-[320px] w-[320px] opacity-[0.045] lg:h-[420px] lg:w-[420px]"
          />

          <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <Eyebrow tone="light">{eyebrow}</Eyebrow>
              <h2 data-split className="mt-5 text-[2rem] leading-[1.1] font-semibold sm:text-[2.6rem] lg:text-[3.1rem]">
                {title}
              </h2>
              {text && <p className="mt-5 max-w-xl text-base leading-relaxed text-navy-300 sm:text-lg">{text}</p>}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              <ButtonLink to={primary.to} size="lg">
                {primary.label}
              </ButtonLink>
              {secondary ? (
                <ButtonLink to={secondary.to} size="lg" variant="outline-light">
                  {secondary.label}
                </ButtonLink>
              ) : (
                <ButtonLink to={site.phones[1].href} size="lg" variant="outline-light" icon={null} iconStart={Phone}>
                  {site.phones[1].display}
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
