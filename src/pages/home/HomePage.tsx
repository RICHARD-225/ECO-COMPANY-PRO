import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router';
import { usePageAnimations } from '../../animation/usePageAnimations';
import { MediaLabel } from '../../components/media/MediaLabel';
import { ResponsiveImage } from '../../components/media/ResponsiveImage';
import { CtaBand } from '../../components/sections/CtaBand';
import { ArrowLink, ButtonLink } from '../../components/ui/Button';
import { LogoMark } from '../../components/ui/Logo';
import { IconBadge, SectionHeading } from '../../components/ui/Typography';
import { getMedia, type MediaId } from '../../content/media';
import { complementaryMissions, services, values } from '../../content/services';
import { site } from '../../content/site';
import { useSeo } from '../../lib/seo';
import { HomeHero } from './HomeHero';

export function HomePage() {
  const root = useRef<HTMLDivElement>(null);
  usePageAnimations(root);
  useSeo(
    'Ingénierie et construction à Bouaké',
    'ECO-COMPANY SARL, Engineering and Construction Company à Bouaké : bureau d’études, conseils, économie des projets, AMO, contrôle technique, suivi et réalisation.',
  );

  return (
    <div ref={root}>
      <HomeHero />
      <Presentation />
      <Domains />
      <Missions />
      <Method />
      <Values />
      <Gallery />
      <CtaBand
        title="Un projet de construction en préparation ?"
        text="Étude, estimation, accompagnement, contrôle ou réalisation : présentez-nous votre besoin, nous vous orientons vers la bonne mission."
      />
    </div>
  );
}

/* ───────────── Présentation de l'entreprise ───────────── */
function Presentation() {
  const pillars = ['Bureau d’études', 'Conseils', 'Suivi & contrôle', 'Réalisation'];
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-mist-50 to-white py-24 lg:py-36">
      <div className="container-site grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6 lg:pr-8">
          <SectionHeading
            eyebrow="Qui sommes-nous"
            title="Une seule équipe, de l’étude à la réalisation."
            lead={`${site.legalName} est une entreprise ivoirienne d’ingénierie et de construction basée à Bouaké. Bureau d’études, conseil, contrôle et réalisation : nous suivons votre projet de l’idée jusqu’à la réception de l’ouvrage.`}
          />
          <ul className="mt-9 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {pillars.map((p) => (
              <li key={p} data-reveal className="flex items-center gap-3 text-[15px] font-medium text-navy-900">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-leaf-600" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <div data-reveal className="mt-10">
            <ArrowLink to="/a-propos">En savoir plus sur l’entreprise</ArrowLink>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div
            data-reveal-image
            className="relative ml-auto aspect-[5/4] w-full overflow-hidden rounded-2xl shadow-lift sm:w-[86%]"
          >
            <ResponsiveImage id="equipe-revue-de-plans" sizes="(min-width: 1024px) 560px, 90vw" />
          </div>
          <div
            data-reveal-image
            data-delay="0.25"
            className="absolute -bottom-10 left-0 hidden aspect-square w-[42%] overflow-hidden rounded-2xl shadow-lift ring-8 ring-white sm:block"
          >
            <ResponsiveImage id="coffrage-escalier-beton" sizes="280px" />
          </div>
          <div
            data-reveal
            className="absolute -top-6 left-4 flex max-w-[260px] items-center gap-4 rounded-2xl bg-white p-4 shadow-lift sm:left-0 sm:p-5"
          >
            <LogoMark className="h-11 w-11" />
            <p className="text-[13px] leading-snug font-semibold text-navy-900">
              {site.activity}
              <span className="mt-0.5 block font-normal text-body">
                {site.address.city}, {site.address.country}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Domaines d'intervention ───────────── */
function Domains() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          align="center"
          eyebrow="Domaines d’intervention"
          title="Cinq domaines d’expertise pour sécuriser vos projets."
          lead="De la première analyse à la réception des travaux, nous intervenons là où votre projet a besoin d’un regard technique."
        />
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.id}
              to={`/services#${s.id}`}
              data-reveal
              className="group relative flex flex-col rounded-2xl border border-mist-200 bg-white p-7 transition-[transform,box-shadow,border-color] duration-500 ease-(--ease-expo) hover:-translate-y-1.5 hover:border-leaf-600/30 hover:shadow-lift lg:p-8"
            >
              <div className="flex items-start justify-between">
                <IconBadge icon={s.icon} className="group-hover:bg-leaf-600 group-hover:text-white" />
                <span className="font-display text-4xl font-semibold text-mist-200 transition-colors duration-500 group-hover:text-leaf-100">
                  {s.number}
                </span>
              </div>
              <h3 className="mt-8 text-[1.35rem] leading-snug font-semibold text-navy-900">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-body">{s.summary}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-leaf-600">
                Voir le détail
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
          <div
            data-reveal
            className="relative isolate flex flex-col justify-between overflow-hidden rounded-2xl bg-navy-900 p-7 text-white lg:p-8"
          >
            <div className="bg-blueprint absolute inset-0 -z-10" aria-hidden="true" />
            <div className="absolute -right-20 -bottom-20 -z-10 h-60 w-60 rounded-full bg-leaf-500/30 blur-3xl" aria-hidden="true" />
            <div>
              <h3 className="text-[1.35rem] leading-snug font-semibold">Un besoin spécifique ?</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-navy-300">
                Chaque projet est différent. Décrivez-nous le vôtre : nous identifions ensemble la mission adaptée.
              </p>
            </div>
            <ButtonLink to="/contact" className="mt-8 self-start">
              Discuter d’un projet
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Expertise et missions complémentaires ───────────── */
function Missions() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 py-24 text-white lg:py-32">
      <div className="bg-blueprint absolute inset-0 -z-10" aria-hidden="true" />
      <div className="absolute top-0 right-0 -z-10 hidden w-[55%] opacity-[0.07] lg:block" aria-hidden="true">
        <div data-parallax="20">
          <ResponsiveImage id="elevation-mosquee-planche-c01" sizes="55vw" alt="" imgClassName="invert" />
        </div>
      </div>

      <div className="container-site grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            tone="light"
            eyebrow="Expertise & missions"
            title="Des missions techniques sur tout le cycle du projet."
            lead="Au-delà de nos cinq domaines, nous prenons en charge des missions spécifiques, de la conception des structures jusqu’à la rédaction des marchés."
          />
          <div data-reveal className="mt-9">
            <ButtonLink to="/services" variant="outline-light">
              Tous nos services
            </ButtonLink>
          </div>
          <figure data-reveal-image className="relative mt-12 hidden overflow-hidden rounded-2xl lg:block">
            <ResponsiveImage id="maquette-bim-revit" sizes="460px" className="aspect-[16/10]" />
            <MediaLabel nature="plan" className="absolute top-4 left-4" />
          </figure>
        </div>

        <ol className="lg:col-span-7 lg:col-start-6 lg:pl-12">
          {complementaryMissions.map((m, i) => (
            <li
              key={m.title}
              data-reveal
              className="group flex items-start gap-5 border-t border-white/10 py-7 transition-colors duration-500 last:border-b hover:bg-white/[0.025] sm:gap-8 sm:px-4"
            >
              <span className="w-8 shrink-0 font-display text-xl font-semibold text-leaf-400">0{i + 1}</span>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-white sm:text-[1.4rem]">{m.title}</h3>
                <p className="mt-2 text-[15px] text-navy-300">{m.text}</p>
              </div>
              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-leaf-400 transition-[background-color,color,transform] duration-500 group-hover:rotate-[-8deg] group-hover:bg-leaf-400 group-hover:text-navy-950 sm:inline-flex">
                <m.icon className="h-5 w-5" aria-hidden="true" />
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────────── Méthode ───────────── */
function Method() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Notre approche"
            title="Une méthode claire, du premier diagnostic à la réception."
          />
          <p data-reveal className="max-w-md text-base leading-relaxed text-body lg:pb-2">
            Nos cinq domaines s’enchaînent naturellement. Vous pouvez nous confier une étape précise ou l’ensemble du
            parcours.
          </p>
        </div>

        <div className="relative mt-16 lg:mt-20">
          <div className="absolute top-6 right-0 left-0 hidden h-px bg-mist-200 lg:block" aria-hidden="true">
            <div data-draw className="h-full w-full bg-leaf-600" />
          </div>
          <div className="absolute top-0 bottom-0 left-6 w-px bg-mist-200 lg:hidden" aria-hidden="true" />
        <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
          {services.map((s) => (
            <li key={s.id} data-reveal className="relative flex gap-6 lg:block">
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-mist-200 bg-white font-display text-lg font-semibold text-navy-900 shadow-card">
                {s.number}
              </span>
              <div className="lg:mt-8">
                <p className="font-display text-[1.7rem] font-semibold text-navy-900">{s.step}</p>
                <Link
                  to={`/services#${s.id}`}
                  className="mt-1 inline-block text-xs font-semibold tracking-[0.14em] text-leaf-600 uppercase hover:text-leaf-700"
                >
                  {s.title}
                </Link>
                <p className="mt-3 text-[14.5px] leading-relaxed text-body">{s.summary}</p>
              </div>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Engagements et valeurs ───────────── */
function Values() {
  return (
    <section className="bg-mist-50 py-24 lg:py-32">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="Nos engagements"
              title="Qualité, professionnalisme, rigueur et durabilité."
              lead="Quatre engagements qui guident chacune de nos interventions, sur la planche à dessin comme sur le chantier."
            />
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
          {values.map((v, i) => (
            <article
              key={v.title}
              data-reveal
              className="group rounded-2xl border border-mist-200 bg-white p-8 transition-[box-shadow,transform] duration-500 ease-(--ease-expo) hover:-translate-y-1 hover:shadow-lift lg:p-10"
            >
              <div className="flex items-center justify-between">
                <IconBadge icon={v.icon} />
                <span className="text-xs font-semibold tracking-[0.2em] text-body/60">0{i + 1}</span>
              </div>
              <h3 className="mt-10 text-2xl font-semibold text-navy-900">{v.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-body">{v.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Galerie visuelle ───────────── */
const galleryColumns: { items: { id: MediaId; ratio: string }[]; parallax: number; offset: string }[] = [
  {
    items: [
      { id: 'equipe-chantier-coffrage', ratio: 'aspect-square' },
      { id: 'maconnerie-mur-parpaings', ratio: 'aspect-[4/3]' },
    ],
    parallax: 6,
    offset: '',
  },
  {
    items: [
      { id: 'charpente-metallique-pose-poteaux', ratio: 'aspect-[2/3]' },
      { id: 'pavillon-charpente-metallique-rendu-3d', ratio: 'aspect-[16/10]' },
    ],
    parallax: -10,
    offset: 'lg:mt-20',
  },
  {
    items: [
      { id: 'villa-contemporaine-rendu-3d', ratio: 'aspect-[4/3]' },
      { id: 'ferraillage-dalle-beton', ratio: 'aspect-[3/4]' },
    ],
    parallax: 8,
    offset: '',
  },
  {
    items: [
      { id: 'essai-sol-terrain-01', ratio: 'aspect-[3/4]' },
      { id: 'coulage-beton-plancher', ratio: 'aspect-[7/6]' },
    ],
    parallax: -6,
    offset: 'lg:mt-28',
  },
];

function Gallery() {
  return (
    <section className="overflow-hidden bg-white py-24 lg:py-32">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Galerie"
            title="Sur le terrain et en conception."
            lead="Chantiers, rendus 3D et plans : chaque visuel indique sa nature."
          />
          <div data-reveal className="lg:pb-2">
            <ButtonLink to="/realisations" variant="outline-dark">
              Voir les réalisations
            </ButtonLink>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {galleryColumns.map((col, c) => (
            <div key={c} className={col.offset}>
              <div data-parallax={col.parallax} className="flex flex-col gap-4 lg:gap-5">
                {col.items.map(({ id, ratio }) => {
                  const media = getMedia(id);
                  return (
                    <Link
                      key={id}
                      to="/realisations"
                      aria-label={`${media.alt} — voir les réalisations`}
                      className="group relative block overflow-hidden rounded-xl"
                    >
                      <div data-reveal-image className={ratio}>
                        <ResponsiveImage
                          id={id}
                          sizes="(min-width: 1024px) 300px, 50vw"
                          imgClassName="transition-transform duration-[1.2s] ease-(--ease-expo) group-hover:scale-[1.06]"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <MediaLabel nature={media.nature} className="absolute bottom-3 left-3 max-sm:text-[10px]" />
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
