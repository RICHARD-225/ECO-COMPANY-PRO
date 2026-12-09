import { ArrowLeft, ArrowRight, Info, Plus, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { Flip, gsap, prefersReducedMotion } from '../animation/gsap';
import { useLenis } from '../animation/SmoothScroll';
import { usePageAnimations } from '../animation/usePageAnimations';
import { MediaLabel } from '../components/media/MediaLabel';
import { ResponsiveImage } from '../components/media/ResponsiveImage';
import { CtaBand } from '../components/sections/CtaBand';
import { PageHero } from '../components/sections/PageHero';
import { Button } from '../components/ui/Button';
import { getMedia, natureLabel } from '../content/media';
import { categories, projects, type Project, type ProjectCategory } from '../content/projects';
import { services } from '../content/services';
import { cn } from '../lib/cn';
import { useSeo } from '../lib/seo';

type Filter = ProjectCategory | 'tous';

const categoryLabel = (c: ProjectCategory) => categories.find((x) => x.id === c)?.label ?? c;

export function ProjectsPage() {
  const root = useRef<HTMLDivElement>(null);
  usePageAnimations(root);
  useSeo(
    'Réalisations',
    'Chantiers, rendus 3D et plans d’ECO-COMPANY SARL : une galerie de nos interventions en ingénierie et construction.',
  );

  const [filter, setFilter] = useState<Filter>('tous');
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const grid = useRef<HTMLUListElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);

  const visible = useMemo(
    () => (filter === 'tous' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  const changeFilter = (next: Filter) => {
    if (next === filter) return;
    if (grid.current && !prefersReducedMotion()) {
      flipState.current = Flip.getState(grid.current.querySelectorAll('[data-flip-id]'));
    }
    setFilter(next);
  };

  // Animation de réorganisation de la grille après changement de filtre.
  useEffect(() => {
    const state = flipState.current;
    if (!state || !grid.current) return;
    flipState.current = null;
    Flip.from(state, {
      targets: grid.current.querySelectorAll('[data-flip-id]'),
      duration: 0.75,
      ease: 'expo.inOut',
      absolute: true,
      scale: true,
      nested: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 0.6, delay: 0.25 }),
    });
  }, [filter]);

  return (
    <div ref={root}>
      <PageHero
        current="Réalisations"
        eyebrow="Réalisations"
        title="Nos interventions, sur le terrain et en conception."
        lead="Photographies de chantiers, rendus 3D et plans issus de nos travaux. Chaque visuel indique clairement sa nature."
        image="villa-contemporaine-rendu-3d"
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="container-site">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label="Filtrer par catégorie" className="flex flex-wrap gap-2" data-reveal>
              {categories.map((c) => {
                const count = c.id === 'tous' ? projects.length : projects.filter((p) => p.category === c.id).length;
                const active = filter === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => changeFilter(c.id)}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors duration-300',
                      active
                        ? 'border-navy-900 bg-navy-900 text-white'
                        : 'border-mist-200 bg-white text-navy-900 hover:border-navy-900/40',
                    )}
                  >
                    {c.label}
                    <span
                      className={cn(
                        'rounded-full px-1.5 text-[11px] tabular-nums',
                        active ? 'bg-white/15 text-white' : 'bg-mist-100 text-body',
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
            <p data-reveal className="flex max-w-md items-start gap-2.5 text-[13px] leading-relaxed text-body">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-leaf-600" aria-hidden="true" />
              Galerie en cours d’enrichissement : les fiches détaillées (lieu, maître d’ouvrage, année) seront
              complétées au fur et à mesure.
            </p>
          </div>

          <p className="sr-only" aria-live="polite">
            {visible.length} élément{visible.length > 1 ? 's' : ''} affiché{visible.length > 1 ? 's' : ''}
          </p>

          {visible.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-dashed border-mist-300 p-12 text-center">
              <p className="font-display text-2xl text-navy-900">Aucun visuel dans cette catégorie pour le moment.</p>
              <Button variant="outline-dark" className="mt-6" icon={null} onClick={() => changeFilter('tous')}>
                Afficher tout
              </Button>
            </div>
          ) : (
            <ul
              ref={grid}
              className="mt-12 grid auto-rows-[300px] grid-flow-dense gap-4 sm:grid-cols-2 lg:auto-rows-[320px] lg:grid-cols-3 lg:gap-5"
            >
              {visible.map((p, i) => (
                <ProjectCard key={p.id} project={p} onOpen={() => setOpenIndex(i)} />
              ))}
              <GridCtaTile cells={visible.reduce((n, p) => n + (p.featured ? 2 : 1), 0)} />
            </ul>
          )}
        </div>
      </section>

      <CtaBand
        title="Votre projet pourrait être le prochain."
        text="Parlez-nous de votre ouvrage : étude, estimation, suivi ou réalisation."
      />

      <ProjectDialog
        items={visible}
        index={openIndex}
        onNavigate={setOpenIndex}
        onClose={() => setOpenIndex(null)}
      />
    </div>
  );
}

/** Tuile d'appel qui complète la dernière ligne de la grille (2 colonnes tablette, 3 colonnes desktop). */
function GridCtaTile({ cells }: { cells: number }) {
  const smSpan = cells % 2 === 0 ? 'sm:col-span-2' : '';
  const lgSpan = ['lg:col-span-3', 'lg:col-span-2', 'lg:col-span-1'][cells % 3];
  return (
    <li
      data-flip-id="cta-tile"
      className={cn(
        'relative isolate flex flex-col justify-between overflow-hidden rounded-2xl bg-navy-900 p-7 text-white lg:p-8',
        smSpan,
        lgSpan,
      )}
    >
      <div className="bg-blueprint absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="absolute -right-16 -bottom-16 -z-10 h-56 w-56 rounded-full bg-leaf-500/30 blur-3xl"
        aria-hidden="true"
      />
      <div>
        <p className="text-[11px] font-semibold tracking-[0.18em] text-leaf-400 uppercase">Votre projet</p>
        <p className="mt-3 max-w-sm font-display text-2xl leading-snug">
          Une étude, un chantier, un ouvrage à concevoir&nbsp;?
        </p>
      </div>
      <Link
        to="/contact"
        className="group inline-flex items-center gap-2 self-start rounded-full bg-leaf-600 px-5 py-3 text-sm font-semibold transition-colors hover:bg-leaf-700"
      >
        Discuter d’un projet
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </li>
  );
}

function ProjectCard({ project: p, onOpen }: { project: Project; onOpen: () => void }) {
  const media = getMedia(p.media);
  return (
    <li data-flip-id={p.id} className={cn('relative', p.featured && 'sm:col-span-2')}>
      <button
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        aria-label={`${p.title} (${natureLabel[media.nature]}) — voir la fiche`}
        className="group relative block h-full w-full overflow-hidden rounded-2xl bg-navy-900 text-left"
      >
        <ResponsiveImage
          id={p.media}
          sizes={p.featured ? '(min-width: 1024px) 820px, 100vw' : '(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw'}
          className="absolute inset-0"
          imgClassName="transition-transform duration-[1.2s] ease-(--ease-expo) group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent transition-opacity duration-500 group-hover:opacity-95" />
        <MediaLabel nature={media.nature} className="absolute top-4 left-4" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 lg:p-6">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-leaf-400 uppercase">
              {categoryLabel(p.category)}
            </p>
            <h3 className="mt-1.5 text-xl leading-snug font-semibold text-white lg:text-[1.35rem]">{p.title}</h3>
          </div>
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/25 backdrop-blur-md transition-[transform,background-color,color] duration-500 ease-(--ease-expo) group-hover:rotate-90 group-hover:bg-leaf-400 group-hover:text-navy-950">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">Voir la fiche</span>
          </span>
        </div>
      </button>
    </li>
  );
}

/** Fiche projet en boîte de dialogue native : Échap, focus piégé, navigation au clavier (← →). */
function ProjectDialog({
  items,
  index,
  onNavigate,
  onClose,
}: {
  items: Project[];
  index: number | null;
  onNavigate: (i: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const project = index !== null ? items[index] : undefined;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      dialog.showModal();
      lenis?.stop();
      if (!prefersReducedMotion()) {
        gsap.fromTo(dialog, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.7 });
      }
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project, lenis]);

  useEffect(() => {
    if (!project) lenis?.start();
  }, [project, lenis]);

  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      onNavigate((index + delta + items.length) % items.length);
    },
    [index, items.length, onNavigate],
  );

  const media = project ? getMedia(project.media) : undefined;
  const service = project ? services.find((s) => s.id === project.service) : undefined;

  const details: { label: string; value: string }[] = project
    ? [
        { label: 'Nature du visuel', value: natureLabel[media!.nature] },
        { label: 'Catégorie', value: categoryLabel(project.category) },
        ...(project.location ? [{ label: 'Lieu', value: project.location }] : []),
        ...(project.year ? [{ label: 'Année', value: project.year }] : []),
        ...(project.client ? [{ label: 'Maître d’ouvrage', value: project.client }] : []),
      ]
    : [];
  const hasProjectInfo = project && (project.location || project.year || project.client);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onCancel={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }}
      aria-labelledby="project-title"
      className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-6xl overflow-hidden rounded-3xl bg-white p-0 shadow-2xl"
    >
      {project && media && (
        <div className="grid max-h-[92dvh] lg:grid-cols-[1.45fr_1fr]">
          <div className="relative flex min-h-[260px] items-center justify-center bg-navy-950 lg:min-h-[560px]">
            <ResponsiveImage
              key={project.id}
              id={project.media}
              sizes="(min-width: 1024px) 680px, 100vw"
              className="h-full max-h-[48dvh] w-full lg:max-h-[92dvh]"
              imgClassName="object-contain"
            />
            <MediaLabel nature={media.nature} className="absolute top-4 left-4" />
          </div>

          <div className="flex flex-col overflow-y-auto p-7 sm:p-10" data-lenis-prevent>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-[0.16em] text-body/70 tabular-nums">
                {index! + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer la fiche"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-mist-200 text-navy-900 transition-colors hover:bg-mist-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-8 text-[11px] font-semibold tracking-[0.18em] text-leaf-600 uppercase">
              {categoryLabel(project.category)}
            </p>
            <h2 id="project-title" className="mt-2 text-3xl leading-tight font-semibold text-navy-900">
              {project.title}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-body">{project.description}</p>

            <dl className="mt-8 divide-y divide-mist-200 border-y border-mist-200 text-sm">
              {details.map((d) => (
                <div key={d.label} className="flex justify-between gap-6 py-3">
                  <dt className="text-body">{d.label}</dt>
                  <dd className="text-right font-semibold text-navy-900">{d.value}</dd>
                </div>
              ))}
              {service && (
                <div className="flex justify-between gap-6 py-3">
                  <dt className="text-body">Domaine associé</dt>
                  <dd className="text-right">
                    <Link
                      to={`/services#${service.id}`}
                      onClick={onClose}
                      className="font-semibold text-leaf-600 underline-offset-4 hover:underline"
                    >
                      {service.title}
                    </Link>
                  </dd>
                </div>
              )}
            </dl>
            {!hasProjectInfo && (
              <p className="mt-4 flex items-start gap-2 text-[13px] leading-relaxed text-body">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-leaf-600" aria-hidden="true" />
                Informations détaillées du projet en cours de documentation.
              </p>
            )}

            <div className="mt-auto flex items-center gap-2 pt-10">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Visuel précédent"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-mist-200 text-navy-900 transition-colors hover:border-navy-900"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Visuel suivant"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-mist-200 text-navy-900 transition-colors hover:border-navy-900"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                to="/contact"
                onClick={onClose}
                className="ml-auto text-sm font-semibold text-leaf-600 underline-offset-4 hover:underline"
              >
                Un projet similaire ?
              </Link>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
