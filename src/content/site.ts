// Informations officielles fournies par le client. Ne rien ajouter qui n'ait été confirmé.

export const site = {
  name: 'ECO-COMPANY',
  legalName: 'ECO-COMPANY SARL',
  activity: 'Engineering and Construction Company',
  signature: "L'expertise au service de vos projets de construction.",
  positioning: 'Bureau d’études, conseils, suivi, contrôle et réalisation.',
  address: {
    district: 'Dares Salam 3',
    city: 'Bouaké',
    country: "Côte d'Ivoire",
  },
  email: 'eco.company.sarl@gmail.com',
  phones: [
    { display: '01 01 55 02 77', href: 'tel:+2250101550277' },
    { display: '07 08 07 07 96', href: 'tel:+2250708070796' },
  ],
  whatsapp: { display: '07 08 07 07 96', number: '2250708070796' },
} as const;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.address.district}, ${site.address.city}, ${site.address.country}`,
)}`;

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  `${site.address.district}, ${site.address.city}, Côte d'Ivoire`,
)}&z=14&output=embed`;

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${site.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const navigation = [
  { label: 'Accueil', to: '/' },
  { label: 'À propos', to: '/a-propos' },
  { label: 'Services', to: '/services' },
  { label: 'Réalisations', to: '/realisations' },
  { label: 'Contact', to: '/contact' },
] as const;
