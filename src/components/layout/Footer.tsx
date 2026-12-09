import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router';
import { services } from '../../content/services';
import { navigation, site, whatsappUrl } from '../../content/site';
import { Logo } from '../ui/Logo';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="bg-blueprint pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-site relative grid gap-12 pt-20 pb-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm font-display text-xl leading-snug text-white">« {site.signature} »</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-300">{site.positioning}</p>
        </div>

        <nav aria-label="Pages" className="lg:col-span-2">
          <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-leaf-400 uppercase">Pages</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {navigation.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-white/70 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="lg:col-span-3">
          <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-leaf-400 uppercase">Services</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={`/services#${s.id}`} className="text-white/70 transition-colors hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-leaf-400 uppercase">Contact</h2>
          <ul className="mt-5 space-y-3.5 text-sm text-white/70">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-leaf-400" aria-hidden="true" />
              <span>
                {site.address.district}, {site.address.city}
                <br />
                {site.address.country}
              </span>
            </li>
            {site.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="flex items-center gap-3 transition-colors hover:text-white">
                  <Phone className="h-4 w-4 shrink-0 text-leaf-400" aria-hidden="true" />
                  {p.display}
                </a>
              </li>
            ))}
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-leaf-400" aria-hidden="true" />
                WhatsApp · {site.whatsapp.display}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all transition-colors hover:text-white">
                <Mail className="h-4 w-4 shrink-0 text-leaf-400" aria-hidden="true" />
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. Tous droits réservés.
          </p>
          <p>
            {site.activity} · {site.address.city}, {site.address.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
