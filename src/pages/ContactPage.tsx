import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from 'lucide-react';
import { useRef } from 'react';
import { usePageAnimations } from '../animation/usePageAnimations';
import { PageHero } from '../components/sections/PageHero';
import { QuoteForm } from '../components/sections/QuoteForm';
import { mapsEmbedUrl, mapsUrl, site, whatsappUrl } from '../content/site';
import { useSeo } from '../lib/seo';

type Channel = { icon: LucideIcon; label: string; value: string; href: string; external?: boolean };

const channels: Channel[] = [
  { icon: Phone, label: 'Téléphone', value: site.phones[0].display, href: site.phones[0].href },
  { icon: Phone, label: 'Téléphone', value: site.phones[1].display, href: site.phones[1].href },
  { icon: MessageCircle, label: 'WhatsApp', value: site.whatsapp.display, href: whatsappUrl(), external: true },
  { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
];

export function ContactPage() {
  const root = useRef<HTMLDivElement>(null);
  usePageAnimations(root);
  useSeo(
    'Contact & devis',
    'Contactez ECO-COMPANY SARL à Bouaké (Dares Salam 3) : téléphone, WhatsApp, email et formulaire de demande de devis.',
  );

  return (
    <div ref={root}>
      <PageHero
        current="Contact"
        eyebrow="Contact"
        title="Parlons de votre projet."
        lead="Une étude, une estimation, un suivi de chantier ? Décrivez-nous votre besoin : notre équipe vous recontacte."
      />

      <section className="bg-mist-50 py-16 lg:py-24">
        <div className="container-site grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {channels.map((c) => (
                <li key={c.href} data-reveal>
                  <a
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-center gap-4 rounded-2xl border border-mist-200 bg-white p-5 transition-[border-color,box-shadow,transform] duration-500 ease-(--ease-expo) hover:-translate-y-0.5 hover:border-leaf-600/30 hover:shadow-lift"
                  >
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-leaf-50 text-leaf-600 ring-1 ring-leaf-600/15 transition-colors duration-500 group-hover:bg-leaf-600 group-hover:text-white">
                      <c.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] font-semibold tracking-[0.18em] text-leaf-600 uppercase">
                        {c.label}
                      </span>
                      <span className="mt-0.5 block truncate text-[15px] font-semibold text-navy-900">{c.value}</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-body/50 transition-[transform,color] duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-navy-900"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <div data-reveal className="relative isolate overflow-hidden rounded-2xl bg-navy-900 p-6 text-white sm:p-7">
              <div className="bg-blueprint absolute inset-0 -z-10" aria-hidden="true" />
              <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-leaf-400 uppercase">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Adresse
              </p>
              <p className="mt-3 font-display text-2xl">
                {site.address.district}, {site.address.city}
              </p>
              <p className="mt-1 text-sm text-navy-300">{site.address.country}</p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-leaf-400 hover:text-white"
              >
                Ouvrir dans Google Maps <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div data-reveal className="relative overflow-hidden rounded-2xl border border-mist-200 bg-mist-100">
              {/* Visible tant que la carte n'est pas chargée (ou si elle est bloquée). */}
              <p className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center text-sm text-body">
                <MapPin className="h-5 w-5 text-leaf-600" aria-hidden="true" />
                {site.address.district}, {site.address.city}
              </p>
              <iframe
                title={`Carte : quartier ${site.address.district}, ${site.address.city}`}
                src={mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="relative aspect-[4/3] w-full grayscale-[0.6] lg:aspect-[16/11]"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div data-reveal className="rounded-3xl border border-mist-200 bg-white p-6 shadow-card sm:p-10 lg:p-12">
              <h2 className="text-3xl font-semibold text-navy-900 sm:text-[2.2rem]">Demande de devis</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-body">
                Présentez-nous votre projet en quelques lignes. Plus votre description est précise, plus notre réponse
                sera adaptée.
              </p>
              <div className="mt-9">
                <QuoteForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
