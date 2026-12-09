import { Eye, Search, Ruler, ShieldCheck, Target } from 'lucide-react';
import { useRef } from 'react';
import { usePageAnimations } from '../animation/usePageAnimations';
import { ResponsiveImage } from '../components/media/ResponsiveImage';
import { CtaBand } from '../components/sections/CtaBand';
import { PageHero } from '../components/sections/PageHero';
import { ButtonLink } from '../components/ui/Button';
import { Eyebrow, IconBadge, SectionHeading } from '../components/ui/Typography';
import { values } from '../content/services';
import { site } from '../content/site';
import { useSeo } from '../lib/seo';

const approach = [
  {
    icon: Search,
    title: 'Comprendre',
    text: 'Analyse du besoin, du site et des contraintes du projet avant toute décision technique.',
  },
  {
    icon: Ruler,
    title: 'Concevoir et chiffrer',
    text: 'Études techniques, dimensionnement des structures et estimation des coûts.',
  },
  {
    icon: ShieldCheck,
    title: 'Accompagner et contrôler',
    text: 'Suivi des travaux, vérification de la conformité et organisation de la réception.',
  },
];

const expertise = [
  'Structures en béton armé',
  'Charpentes métalliques',
  'Charpentes bois',
  'Économie de la construction',
  'Assistance à maîtrise d’ouvrage',
  'Contrôle technique',
  'Pilotage de chantier',
  'Travaux tous corps d’état',
  'Appels d’offres',
  'CCTP & marchés',
];

export function AboutPage() {
  const root = useRef<HTMLDivElement>(null);
  usePageAnimations(root);
  useSeo(
    'À propos',
    'ECO-COMPANY SARL, entreprise ivoirienne d’ingénierie et de construction à Bouaké : approche, expertise, mission, vision et engagements.',
  );

  return (
    <div ref={root}>
      <PageHero
        current="À propos"
        eyebrow="À propos"
        title="Ingénierie et construction, au service de vos projets."
        lead={site.positioning}
        image="equipe-chantier-coffrage"
      />

      {/* L'entreprise */}
      <section className="bg-white py-24 lg:py-32">
        <div className="container-site grid items-center gap-16 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-5">
            <div data-reveal-image className="aspect-[4/5] overflow-hidden rounded-2xl shadow-lift">
              <ResponsiveImage id="equipe-revue-de-plans" sizes="(min-width: 1024px) 480px, 90vw" />
            </div>
            <div
              data-reveal
              className="absolute -right-4 -bottom-8 max-w-[240px] rounded-2xl bg-navy-900 p-6 text-white shadow-lift sm:-right-8"
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-leaf-400 uppercase">Implantation</p>
              <p className="mt-2 font-display text-xl leading-snug">
                {site.address.city}, {site.address.district}
              </p>
              <p className="mt-1 text-sm text-navy-300">{site.address.country}</p>
            </div>
          </div>
          <div className="lg:col-span-7 lg:pl-8">
            <SectionHeading eyebrow="L’entreprise" title={<>{site.legalName}, Engineering and Construction Company.</>} />
            <div data-reveal className="mt-7 space-y-5 text-base leading-relaxed text-body sm:text-[17px]">
              <p>
                {site.legalName} est une entreprise ivoirienne d’ingénierie et de construction implantée à{' '}
                {site.address.city}, quartier {site.address.district}.
              </p>
              <p>
                Notre positionnement réunit au sein d’une même structure le bureau d’études, le conseil, le suivi, le
                contrôle et la réalisation. Cette continuité garde une vision d’ensemble du projet et limite les
                ruptures entre la conception et le chantier.
              </p>
            </div>
            <blockquote data-reveal className="mt-9 border-l-2 border-leaf-600 pl-6">
              <p className="font-display text-2xl leading-snug text-navy-900 italic sm:text-[1.7rem]">
                « {site.signature} »
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Approche et expertise */}
      <section className="bg-mist-50 py-24 lg:py-32">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow="Notre approche"
            title="Une approche intégrée, de la conception au chantier."
            lead="Nous abordons chaque projet dans sa globalité : comprendre avant de concevoir, chiffrer avant d’engager, contrôler avant de réceptionner."
          />
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {approach.map((a, i) => (
              <article key={a.title} data-reveal className="relative rounded-2xl border border-mist-200 bg-white p-8 lg:p-10">
                <span className="absolute top-8 right-8 font-display text-5xl font-semibold text-mist-100 lg:top-10 lg:right-10">
                  {i + 1}
                </span>
                <IconBadge icon={a.icon} />
                <h3 className="mt-10 text-2xl font-semibold text-navy-900">{a.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-body">{a.text}</p>
              </article>
            ))}
          </div>

          <div data-reveal className="mt-16 rounded-2xl border border-mist-200 bg-white p-8 lg:flex lg:items-center lg:gap-12 lg:p-10">
            <div className="shrink-0 lg:w-64">
              <Eyebrow>Expertise</Eyebrow>
              <h3 className="mt-3 text-2xl font-semibold text-navy-900">Nos domaines techniques</h3>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2.5 lg:mt-0">
              {expertise.map((e) => (
                <li
                  key={e}
                  className="rounded-full border border-mist-200 bg-mist-50 px-4 py-2 text-sm font-medium text-navy-900 transition-colors hover:border-leaf-600/40 hover:bg-leaf-50"
                >
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Mission et vision */}
      <section className="relative isolate overflow-hidden bg-navy-900 py-24 text-white lg:py-32">
        <div className="bg-blueprint absolute inset-0 -z-10" aria-hidden="true" />
        <div
          className="absolute top-0 left-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-leaf-500/15 blur-[120px]"
          aria-hidden="true"
        />
        <div className="container-site grid gap-5 md:grid-cols-2">
          {[
            {
              icon: Target,
              label: 'Notre mission',
              text: 'Accompagner les maîtres d’ouvrage et les entreprises en apportant une expertise technique fiable à chaque étape, de l’étude à la réception des ouvrages.',
            },
            {
              icon: Eye,
              label: 'Notre vision',
              text: 'Être un partenaire de référence en ingénierie et construction, reconnu pour la qualité, la rigueur et la durabilité de ses interventions.',
            },
          ].map((b) => (
            <article
              key={b.label}
              data-reveal
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm sm:p-10 lg:p-12"
            >
              <IconBadge icon={b.icon} tone="light" />
              <h2 className="mt-8 text-3xl font-semibold lg:text-4xl">{b.label}</h2>
              <p className="mt-4 text-base leading-relaxed text-navy-300 sm:text-lg">{b.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Engagements */}
      <section className="bg-white py-24 lg:py-32">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                eyebrow="Nos engagements"
                title="Ce sur quoi vous pouvez compter."
                lead="Quatre engagements qui structurent notre manière de travailler avec vous."
              />
              <div data-reveal-image className="mt-10 hidden aspect-[4/3] overflow-hidden rounded-2xl lg:block">
                <ResponsiveImage id="coffrage-escalier-beton" sizes="460px" />
              </div>
            </div>
          </div>
          <ol className="lg:col-span-7">
            {values.map((v, i) => (
              <li key={v.title} data-reveal className="grid grid-cols-[auto_1fr] gap-6 border-t border-mist-200 py-10 sm:gap-10">
                <span className="font-display text-4xl font-semibold text-leaf-600 sm:text-5xl">0{i + 1}</span>
                <div>
                  <h3 className="text-3xl font-semibold text-navy-900 sm:text-4xl">{v.title}</h3>
                  <p className="mt-3 max-w-lg text-base leading-relaxed text-body sm:text-[17px]">{v.text}</p>
                </div>
              </li>
            ))}
            <li data-reveal className="border-t border-mist-200 pt-10">
              <ButtonLink to="/services" variant="dark">
                Découvrir nos services
              </ButtonLink>
            </li>
          </ol>
        </div>
      </section>

      <CtaBand
        eyebrow="Nos services"
        title="Découvrez comment nous pouvons intervenir sur votre projet."
        text="Études, économie, AMO, contrôle technique, suivi et réalisation : cinq domaines, une même exigence."
        primary={{ label: 'Voir nos services', to: '/services' }}
        secondary={{ label: 'Nous contacter', to: '/contact' }}
      />
    </div>
  );
}
