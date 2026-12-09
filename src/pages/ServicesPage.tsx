import { CheckCircle2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { usePageAnimations } from '../animation/usePageAnimations';
import { MediaLabel } from '../components/media/MediaLabel';
import { ResponsiveImage } from '../components/media/ResponsiveImage';
import { CtaBand } from '../components/sections/CtaBand';
import { PageHero } from '../components/sections/PageHero';
import { ButtonLink } from '../components/ui/Button';
import { Eyebrow, IconBadge, SectionHeading } from '../components/ui/Typography';
import { getMedia } from '../content/media';
import { complementaryMissions, services, type Service } from '../content/services';
import { cn } from '../lib/cn';
import { useSeo } from '../lib/seo';

export function ServicesPage() {
  const root = useRef<HTMLDivElement>(null);
  usePageAnimations(root);
  useSeo(
    'Services',
    'Études et conseils, économie des projets, assistance à maîtrise d’ouvrage, contrôle technique, suivi et réalisation : les prestations d’ECO-COMPANY SARL.',
  );

  return (
    <div ref={root}>
      <PageHero
        current="Services"
        eyebrow="Nos services"
        title="De l’étude à la réception, une expertise complète."
        lead="Cinq domaines d’intervention et des missions complémentaires pour accompagner votre projet à chaque étape."
        image="charpente-metallique-pose-poteaux"
      >
        <ButtonLink to="/contact" size="lg">
          Demander un devis
        </ButtonLink>
      </PageHero>

      <ServicesNav />

      {services.map((s, i) => (
        <ServiceBlock key={s.id} service={s} alt={i % 2 === 1} />
      ))}

      {/* Missions complémentaires */}
      <section id="missions-complementaires" className="relative isolate overflow-hidden bg-navy-900 py-24 text-white lg:py-32">
        <div className="bg-blueprint absolute inset-0 -z-10" aria-hidden="true" />
        <div className="container-site">
          <SectionHeading
            tone="light"
            eyebrow="Missions complémentaires"
            title="Des compétences techniques ciblées."
            lead="Ces missions peuvent être confiées seules ou en complément de nos domaines d’intervention."
          />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {complementaryMissions.map((m) => (
              <li
                key={m.title}
                data-reveal
                className="group bg-navy-900 p-8 transition-colors duration-500 hover:bg-navy-800 lg:p-10"
              >
                <IconBadge
                  icon={m.icon}
                  tone="light"
                  className="group-hover:bg-leaf-400 group-hover:text-navy-950"
                />
                <h3 className="mt-8 text-xl font-semibold">{m.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-navy-300">{m.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Quel accompagnement pour votre projet ?"
        text="Décrivez-nous votre besoin : nous vous proposons la mission adaptée et un devis."
        primary={{ label: 'Demander un devis', to: '/contact' }}
      />
    </div>
  );
}

/** Barre de navigation collante entre les cinq domaines, avec mise en évidence de la section visible. */
function ServicesNav() {
  const [active, setActive] = useState<string>(services[0]!.id);

  useEffect(() => {
    const sections = services
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Domaines d’intervention"
      className="sticky top-0 z-30 border-b border-mist-200 bg-white/90 backdrop-blur-xl"
    >
      <ul className="container-site flex gap-1 overflow-x-auto py-3 [scrollbar-width:none]">
        {services.map((s) => (
          <li key={s.id} className="shrink-0">
            <Link
              to={`#${s.id}`}
              aria-current={active === s.id ? 'true' : undefined}
              className={cn(
                'flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300',
                active === s.id ? 'bg-navy-900 text-white' : 'text-body hover:bg-mist-100 hover:text-navy-900',
              )}
            >
              <span className={cn('text-xs font-semibold', active === s.id ? 'text-leaf-400' : 'text-leaf-600')}>
                {s.number}
              </span>
              {s.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ServiceBlock({ service: s, alt }: { service: Service; alt: boolean }) {
  const media = getMedia(s.image);
  return (
    <section id={s.id} className={cn('scroll-mt-14 py-24 lg:py-32', alt ? 'bg-mist-50' : 'bg-white')}>
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-36">
            <div data-reveal className="flex items-center gap-4">
              <IconBadge icon={s.icon} />
              <Eyebrow>{s.number} — Domaine d’intervention</Eyebrow>
            </div>
            <h2 data-split className="mt-7 text-[2.1rem] leading-[1.1] font-semibold text-navy-900 sm:text-[2.6rem]">
              {s.title}
            </h2>
            <p data-reveal className="mt-5 text-base leading-relaxed text-body sm:text-[17px]">
              {s.intro}
            </p>
            <figure data-reveal-image className="relative mt-10 aspect-[4/3] overflow-hidden rounded-2xl">
              <ResponsiveImage id={s.image} sizes="(min-width: 1024px) 460px, 90vw" />
              <MediaLabel nature={media.nature} className="absolute top-4 left-4" />
            </figure>
          </div>
        </div>

        <div className="lg:col-span-7 lg:pt-2">
          <p data-reveal className="text-xs font-semibold tracking-[0.2em] text-body/70 uppercase">
            Prestations
          </p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {s.items.map((item) => (
              <li
                key={item.title}
                data-reveal
                className="group rounded-2xl border border-mist-200 bg-white p-7 transition-[border-color,box-shadow,transform] duration-500 ease-(--ease-expo) hover:-translate-y-1 hover:border-leaf-600/30 hover:shadow-lift"
              >
                <CheckCircle2 className="h-6 w-6 text-leaf-600" aria-hidden="true" />
                <h3 className="mt-6 text-xl leading-snug font-semibold text-navy-900">{item.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-body">{item.text}</p>
              </li>
            ))}
            {/* Carte d'appel : comble la case libre si le nombre de prestations est impair, sinon pleine largeur. */}
            <li
              data-reveal
              className={cn(
                'relative isolate flex overflow-hidden rounded-2xl bg-navy-900 p-7 text-white',
                s.items.length % 2 === 1
                  ? 'flex-col justify-between gap-6'
                  : 'flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between',
              )}
            >
              <div className="bg-blueprint absolute inset-0 -z-10" aria-hidden="true" />
              <p className="font-display text-xl leading-snug">Un projet qui nécessite cette mission ?</p>
              <ButtonLink to={`/contact?objet=${s.id}`} className="shrink-0 self-start sm:self-auto">
                Demander un devis
              </ButtonLink>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
