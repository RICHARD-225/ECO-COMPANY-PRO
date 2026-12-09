import type { MediaId } from './media';

export type ProjectCategory = 'chantiers' | 'conception' | 'plans';

export const categories: { id: ProjectCategory | 'tous'; label: string }[] = [
  { id: 'tous', label: 'Tout' },
  { id: 'chantiers', label: 'Chantiers' },
  { id: 'conception', label: 'Conception & rendus 3D' },
  { id: 'plans', label: 'Plans & modélisation' },
];

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  media: MediaId;
  /** Identifiant du domaine de services associé (voir services.ts). */
  service: string;
  description: string;
  /**
   * Informations à renseigner uniquement lorsqu'elles sont confirmées par ECO-COMPANY.
   * Tant qu'elles sont absentes, elles ne sont pas affichées.
   */
  location?: string;
  year?: string;
  client?: string;
  featured?: boolean;
};

// Photos provisoires fournies par le client, en attendant les photographies définitives.
// Aucune information de lieu, client ou date n'est indiquée tant qu'elle n'est pas validée.
export const projects: Project[] = [
  {
    id: 'plancher-beton-etage',
    title: 'Plancher en béton armé en étage',
    category: 'chantiers',
    media: 'coulage-beton-plancher',
    service: 'suivi-et-realisation',
    description:
      'Réalisation d’un plancher en étage : coffrage, ferraillage et préparation du coulage, avec suivi des équipes sur site.',
    featured: true,
  },
  {
    id: 'villa-contemporaine',
    title: 'Villa contemporaine',
    category: 'conception',
    media: 'villa-contemporaine-rendu-3d',
    service: 'etudes-et-conseils',
    description:
      'Visualisation 3D d’une villa à étage : volumes en porte-à-faux, parements en pierre et menuiseries vitrées.',
    featured: true,
  },
  {
    id: 'ossature-metallique',
    title: 'Pose d’ossature métallique',
    category: 'chantiers',
    media: 'charpente-metallique-pose-poteaux',
    service: 'suivi-et-realisation',
    description:
      'Mise en place de poutres et poteaux métalliques sur maçonnerie, avec ajustement des assemblages sur site.',
  },
  {
    id: 'ferraillage-dalle',
    title: 'Ferraillage de dalle et d’escalier',
    category: 'chantiers',
    media: 'ferraillage-dalle-beton',
    service: 'controle-technique',
    description:
      'Armatures de dalle et coffrage d’escalier en place, étape clé à vérifier avant le coulage du béton.',
  },
  {
    id: 'maquette-numerique',
    title: 'Maquette numérique d’un bâtiment',
    category: 'plans',
    media: 'maquette-bim-revit',
    service: 'economie-des-projets',
    description:
      'Modélisation 3D d’un bâtiment à étage, support de coordination, de quantification et de visualisation.',
    featured: true,
  },
  {
    id: 'pavillon-charpente',
    title: 'Pavillon à charpente métallique',
    category: 'conception',
    media: 'pavillon-charpente-metallique-rendu-3d',
    service: 'etudes-et-conseils',
    description: 'Visualisation 3D d’un pavillon ouvert couvert par une charpente métallique en treillis.',
  },
  {
    id: 'intervention-terrain',
    title: 'Intervention technique sur terrain',
    category: 'chantiers',
    media: 'essai-sol-terrain-01',
    service: 'etudes-et-conseils',
    description: 'Intervention de techniciens sur un terrain avec matériel de sondage.',
  },
  {
    id: 'escalier-beton',
    title: 'Coffrage d’escalier et voiles',
    category: 'chantiers',
    media: 'coffrage-escalier-beton',
    service: 'suivi-et-realisation',
    description: 'Coffrage d’un escalier en béton et de voiles attenants en cours de réalisation.',
  },
  {
    id: 'elevation-c01',
    title: 'Élévation architecturale — planche C01',
    category: 'plans',
    media: 'elevation-mosquee-planche-c01',
    service: 'etudes-et-conseils',
    description: 'Plan d’élévation coté d’un édifice cultuel, avec niveaux et hauteurs des différents volumes.',
  },
  {
    id: 'platines-ancrage',
    title: 'Plancher et platines d’ancrage',
    category: 'chantiers',
    media: 'charpente-metallique-platines-ancrage',
    service: 'suivi-et-realisation',
    description:
      'Coffrage de plancher en étage et préparation de platines avec tiges d’ancrage pour une structure métallique.',
  },
  {
    id: 'salle-reunion',
    title: 'Aménagement d’une salle de réunion',
    category: 'conception',
    media: 'salle-reunion-rendu-3d',
    service: 'etudes-et-conseils',
    description: 'Visualisation 3D d’une salle de réunion : mobilier, éclairage suspendu et rangements en bois.',
  },
  {
    id: 'maconnerie',
    title: 'Élévation de maçonnerie',
    category: 'chantiers',
    media: 'maconnerie-mur-parpaings',
    service: 'suivi-et-realisation',
    description: 'Équipe en cours de montage d’un mur en parpaings.',
  },
  {
    id: 'salle-vitree',
    title: 'Salle de réunion vitrée',
    category: 'conception',
    media: 'bureau-salle-reunion-vitree-rendu-3d',
    service: 'etudes-et-conseils',
    description: 'Visualisation 3D d’un espace de réunion ouvert sur une large façade vitrée.',
  },
  {
    id: 'batiment-gros-oeuvre',
    title: 'Bâtiment en gros œuvre',
    category: 'chantiers',
    media: 'batiment-r1-en-construction',
    service: 'suivi-et-realisation',
    description: 'Bâtiment à étage en phase de gros œuvre : ossature béton et remplissage en maçonnerie.',
  },
];
