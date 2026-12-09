import { Mail, MapPin, Phone, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router';
import { gsap, prefersReducedMotion } from '../../animation/gsap';
import { useLenis } from '../../animation/SmoothScroll';
import { navigation, site } from '../../content/site';
import { cn } from '../../lib/cn';
import { ButtonLink } from '../ui/Button';
import { Logo } from '../ui/Logo';

/** Menu plein écran (mobile/tablette) basé sur <dialog> : piège du focus et touche Échap natifs. */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      lenis?.stop();
      if (!prefersReducedMotion()) {
        gsap.fromTo(dialog, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'expo.inOut' });
        gsap.from(dialog.querySelectorAll('[data-menu-item]'), { yPercent: 120, duration: 0.9, stagger: 0.05, delay: 0.3 });
      }
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, lenis]);

  useEffect(() => {
    if (!open) lenis?.start();
  }, [open, lenis]);

  return (
    <dialog
      ref={ref}
      id="mobile-menu"
      aria-label="Menu"
      onClose={onClose}
      onCancel={onClose}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-navy-950 p-0 text-white backdrop:bg-transparent"
    >
      <div className="bg-blueprint flex h-full flex-col">
        <div className="container-site flex h-[76px] items-center justify-between">
          <Logo tone="light" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Navigation mobile" className="container-site mt-8 flex-1">
          <ul className="space-y-1">
            {navigation.map((item, i) => (
              <li key={item.to} className="overflow-hidden">
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={onClose}
                  data-menu-item
                  className={({ isActive }) =>
                    cn(
                      'flex items-baseline gap-4 py-2 font-display text-[2.4rem] leading-tight font-semibold transition-colors sm:text-5xl',
                      isActive ? 'text-leaf-400' : 'text-white hover:text-leaf-400',
                    )
                  }
                >
                  <span className="font-sans text-xs font-semibold tracking-widest text-white/40">0{i + 1}</span>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="container-site space-y-3 border-t border-white/10 py-8 text-sm text-white/70">
          {site.phones.map((p) => (
            <a key={p.href} href={p.href} className="flex items-center gap-3 hover:text-white">
              <Phone className="h-4 w-4 text-leaf-400" aria-hidden="true" /> {p.display}
            </a>
          ))}
          <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all hover:text-white">
            <Mail className="h-4 w-4 shrink-0 text-leaf-400" aria-hidden="true" /> {site.email}
          </a>
          <p className="flex items-center gap-3">
            <MapPin className="h-4 w-4 text-leaf-400" aria-hidden="true" /> {site.address.city}, {site.address.district}
          </p>
          <ButtonLink to="/contact" className="mt-4 w-full" size="lg" onClick={onClose}>
            Demander un devis
          </ButtonLink>
        </div>
      </div>
    </dialog>
  );
}
