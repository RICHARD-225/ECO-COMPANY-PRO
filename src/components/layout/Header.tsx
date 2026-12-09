import { Menu, Phone } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { navigation, site } from '../../content/site';
import { cn } from '../../lib/cn';
import { ButtonLink } from '../ui/Button';
import { Logo } from '../ui/Logo';
import { MobileMenu } from './MobileMenu';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Se masque en descendant, réapparaît en remontant (au-delà du hero).
      setHidden(y > 640 && y > lastY.current + 4);
      if (y < lastY.current - 4 || y <= 640) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  const solid = scrolled;

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-(--ease-expo)',
          solid
            ? 'bg-white/92 shadow-[0_1px_0_rgb(11_27_51/0.08),0_12px_32px_-24px_rgb(11_27_51/0.4)] backdrop-blur-xl'
            : 'bg-transparent',
          hidden && !menuOpen ? '-translate-y-full' : 'translate-y-0',
        )}
      >
        <div className="container-site flex h-[76px] items-center justify-between gap-6 lg:h-[84px]">
          <Link to="/" aria-label="ECO-COMPANY SARL — accueil" className="rounded-lg">
            <Logo tone={solid ? 'dark' : 'light'} />
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navigation.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      cn(
                        'relative rounded-full px-4 py-2 text-[14.5px] font-medium transition-colors duration-300',
                        solid ? 'text-navy-900/75 hover:text-navy-900' : 'text-white/75 hover:text-white',
                        isActive && (solid ? 'text-navy-900!' : 'text-white!'),
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        <span
                          aria-hidden="true"
                          className={cn(
                            'absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-leaf-500 transition-[opacity,transform] duration-300',
                            isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
                          )}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={site.phones[1].href}
              className={cn(
                'hidden items-center gap-2 text-sm font-semibold transition-colors xl:inline-flex',
                solid ? 'text-navy-900 hover:text-leaf-600' : 'text-white hover:text-leaf-400',
              )}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {site.phones[1].display}
            </a>
            {/* Enveloppe : la classe inline-flex du bouton l'emporterait sur `hidden`. */}
            <span className="hidden sm:block">
              <ButtonLink to="/contact" icon={null}>
                Demander un devis
              </ButtonLink>
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className={cn(
                'inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden',
                solid ? 'border-navy-900/15 text-navy-900' : 'border-white/25 text-white',
              )}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
