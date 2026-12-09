import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import type { MediaId } from '../../content/media';
import { ResponsiveImage } from '../media/ResponsiveImage';
import { Eyebrow } from '../ui/Typography';

/** En-tête commun des pages internes : fond navy, trame de plan, image optionnelle fondue à droite. */
export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  current,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  image?: MediaId;
  /** Libellé de la page courante pour le fil d'Ariane. */
  current: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 text-white">
      <div className="bg-blueprint absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="absolute -top-48 right-[-10%] -z-10 h-[620px] w-[620px] rounded-full bg-leaf-500/20 blur-[130px]"
        aria-hidden="true"
      />

      {image && (
        <div className="absolute inset-y-0 right-0 -z-10 hidden w-[48%] overflow-hidden lg:block" aria-hidden="true">
          <div data-parallax="12" className="absolute inset-x-0 -top-[7.5%] h-[115%]">
            <ResponsiveImage id={image} sizes="50vw" alt="" priority className="h-full" imgClassName="opacity-70" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/70 to-navy-900/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-navy-900/50" />
        </div>
      )}

      <div className="container-site relative pt-36 pb-20 sm:pt-40 lg:pt-48 lg:pb-28">
        <nav aria-label="Fil d’Ariane" data-reveal>
          <ol className="flex items-center gap-2 text-xs font-medium text-white/50">
            <li>
              <Link to="/" className="transition-colors hover:text-white">
                Accueil
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className="text-white/80">
              {current}
            </li>
          </ol>
        </nav>
        <div className="mt-8" data-reveal>
          <Eyebrow tone="light" variant="pill">
            {eyebrow}
          </Eyebrow>
        </div>
        <h1
          data-split
          className="mt-6 max-w-3xl text-[2.6rem] leading-[1.06] font-semibold text-white sm:text-[3.4rem] lg:text-[4.1rem]"
        >
          {title}
        </h1>
        {lead && (
          <p data-reveal className="mt-7 max-w-xl text-base leading-relaxed text-navy-300 sm:text-lg">
            {lead}
          </p>
        )}
        {children && (
          <div data-reveal className="mt-9 flex flex-wrap gap-3">
            {children}
          </div>
        )}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </section>
  );
}
