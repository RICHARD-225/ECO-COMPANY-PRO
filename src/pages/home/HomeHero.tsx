import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { gsap, MOTION_OK, prefersReducedMotion, useGSAP } from '../../animation/gsap';
import { ButtonLink } from '../../components/ui/Button';
import { Eyebrow } from '../../components/ui/Typography';
import { heroVideo } from '../../content/media';
import { services } from '../../content/services';
import { site } from '../../content/site';

/** Vidéo d'arrière-plan : version mobile/desktop, poster seul si mouvement réduit ou économie de données. */
function useHeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (prefersReducedMotion() || saveData) return;
    setSrc(window.matchMedia('(min-width: 768px)').matches ? heroVideo.srcDesktop : heroVideo.srcMobile);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video || !src) return;
    video.muted = true;
    video.play().then(
      () => setPlaying(true),
      () => setPlaying(false),
    );
  }, [src]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) void video.play().then(() => setPlaying(true));
    else {
      video.pause();
      setPlaying(false);
    }
  };

  return { ref, src, playing, toggle };
}

export function HomeHero() {
  const root = useRef<HTMLElement>(null);
  const video = useHeroVideo();

  // Léger effet de profondeur à la sortie du hero.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const trigger = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to('[data-hero-media]', { yPercent: 18, scale: 1.08, ease: 'none', scrollTrigger: trigger });
        gsap.to('[data-hero-content]', { yPercent: -12, autoAlpha: 0.2, ease: 'none', scrollTrigger: trigger });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative isolate flex min-h-[640px] overflow-hidden bg-navy-950 text-white md:min-h-[760px] lg:min-h-svh"
    >
      <div data-hero-media className="absolute inset-0 -z-10" aria-hidden="true">
        <video
          ref={video.ref}
          src={video.src}
          poster={heroVideo.poster}
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-950/75 to-navy-950/25" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-navy-950 via-navy-950/60 to-transparent" aria-hidden="true" />
      <div className="bg-blueprint absolute inset-0 -z-10 opacity-60" aria-hidden="true" />

      <div className="container-site flex flex-col justify-end pt-32 pb-8 lg:pt-40">
        <div data-hero-content>
          <div className="max-w-3xl">
            <div data-reveal>
              <Eyebrow tone="light" variant="pill">
                Bureau d’études · {site.address.city}, {site.address.country}
              </Eyebrow>
            </div>
            <h1
              data-split
              className="mt-7 text-[2.65rem] leading-[1.04] font-semibold text-white sm:text-6xl lg:text-[4.25rem]"
            >
              L’expertise au service de vos <span className="text-leaf-400">projets de construction.</span>
            </h1>
            <p data-reveal className="mt-7 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              {site.legalName} accompagne maîtres d’ouvrage et entreprises : études, conseils, suivi, contrôle et
              réalisation de vos ouvrages.
            </p>
            <div data-reveal className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="/services" size="lg">
                Découvrir nos services
              </ButtonLink>
              <ButtonLink to="/contact" size="lg" variant="outline-light">
                Discuter d’un projet
              </ButtonLink>
            </div>
          </div>

          <ul className="mt-14 hidden gap-3 md:grid md:grid-cols-5 lg:mt-16">
            {services.map((s) => (
              <li key={s.id} data-reveal>
                <Link
                  to={`/services#${s.id}`}
                  className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md transition-[background-color,border-color] duration-500 hover:border-leaf-400/40 hover:bg-white/[0.08] lg:p-5"
                >
                  <span className="flex items-center justify-between">
                    <span className="font-display text-2xl font-semibold text-leaf-400">{s.number}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-white/40 transition-[transform,color] duration-500 ease-(--ease-expo) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-[13.5px] leading-snug font-medium text-white/85">{s.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-white/50">
          <span className="hidden items-center gap-2 sm:inline-flex">
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
            Faites défiler
          </span>
          <span className="flex items-center gap-3">
            <span>{heroVideo.caption}</span>
            {video.src && (
              <button
                type="button"
                onClick={video.toggle}
                aria-label={video.playing ? 'Mettre la vidéo en pause' : 'Lire la vidéo'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white hover:text-white"
              >
                {video.playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
            )}
          </span>
        </div>
      </div>
    </section>
  );
}
