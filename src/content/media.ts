import manifest from './media-manifest.json';

/** Généré par `npm run images` (scripts/optimize-images.mjs). */
type ManifestEntry = {
  width: number;
  height: number;
  placeholder: string;
  variants: { avif: { w: number; src: string }[]; webp: { w: number; src: string }[] };
};

export type MediaId = keyof typeof manifest;

/**
 * Nature de la ressource — affichée au visiteur pour ne jamais confondre
 * un rendu 3D ou un plan avec un ouvrage construit.
 */
export type MediaNature = 'photo-chantier' | 'photo-equipe' | 'rendu-3d' | 'plan';

export const natureLabel: Record<MediaNature, string> = {
  'photo-chantier': 'Photo de chantier',
  'photo-equipe': 'Équipe sur site',
  'rendu-3d': 'Rendu 3D — conception',
  plan: 'Plan & modélisation',
};

export type Media = ManifestEntry & { id: MediaId; alt: string; nature: MediaNature };

const meta: Record<MediaId, { alt: string; nature: MediaNature }> = {
  'equipe-chantier-coffrage': {
    alt: 'Techniciens d’ECO-COMPANY SARL en intervention sur un coffrage en bois',
    nature: 'photo-equipe',
  },
  'equipe-revue-de-plans': {
    alt: 'Trois techniciens en gilets de sécurité étudient un plan sur site',
    nature: 'photo-equipe',
  },
  'ferraillage-dalle-beton': {
    alt: 'Ferraillage d’une dalle et coffrage d’escalier avant coulage du béton',
    nature: 'photo-chantier',
  },
  'batiment-r1-en-construction': {
    alt: 'Bâtiment à étage en phase de gros œuvre, vu depuis la rue',
    nature: 'photo-chantier',
  },
  'coffrage-escalier-beton': {
    alt: 'Coffrage d’un escalier et voiles en béton sur chantier',
    nature: 'photo-chantier',
  },
  'charpente-metallique-pose-poteaux': {
    alt: 'Pose de poutres et poteaux métalliques sur maçonnerie',
    nature: 'photo-chantier',
  },
  'charpente-metallique-platines-ancrage': {
    alt: 'Coffrage de plancher en étage et platines avec tiges d’ancrage pour structure métallique',
    nature: 'photo-chantier',
  },
  'essai-sol-terrain-01': {
    alt: 'Deux techniciens réalisent une intervention technique sur un terrain',
    nature: 'photo-chantier',
  },
  'essai-sol-terrain-02': {
    alt: 'Technicien manipulant un appareil de sondage sur un terrain enherbé',
    nature: 'photo-chantier',
  },
  'coulage-beton-plancher': {
    alt: 'Équipe sur un plancher en béton en cours de réalisation, en étage',
    nature: 'photo-chantier',
  },
  'maconnerie-mur-parpaings': {
    alt: 'Ouvriers montant un mur en parpaings',
    nature: 'photo-chantier',
  },
  'villa-contemporaine-rendu-3d': {
    alt: 'Rendu 3D d’une villa contemporaine à étage avec parements en pierre',
    nature: 'rendu-3d',
  },
  'pavillon-charpente-metallique-rendu-3d': {
    alt: 'Rendu 3D d’un pavillon ouvert à charpente métallique',
    nature: 'rendu-3d',
  },
  'salle-reunion-rendu-3d': {
    alt: 'Rendu 3D d’une salle de réunion avec bibliothèques en bois',
    nature: 'rendu-3d',
  },
  'bureau-salle-reunion-vitree-rendu-3d': {
    alt: 'Rendu 3D d’une salle de réunion largement vitrée',
    nature: 'rendu-3d',
  },
  'elevation-mosquee-planche-c01': {
    alt: 'Plan d’élévation architecturale d’un édifice cultuel avec cotes, planche C01',
    nature: 'plan',
  },
  'maquette-bim-revit': {
    alt: 'Maquette numérique 3D d’un bâtiment dans un logiciel de modélisation BIM',
    nature: 'plan',
  },
};

export function getMedia(id: MediaId): Media {
  return { ...(manifest as Record<MediaId, ManifestEntry>)[id], ...meta[id], id };
}

export const heroVideo = {
  srcDesktop: '/assets/eco-company/video/hero-illustration-1920.mp4',
  srcMobile: '/assets/eco-company/video/hero-illustration-960.mp4',
  poster: '/assets/eco-company/video/hero-illustration-poster.webp',
  /** Séquence d'illustration : ne pas présenter comme un chantier de l'entreprise. */
  caption: 'Vidéo d’illustration',
};
