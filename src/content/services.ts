import type { LucideIcon } from 'lucide-react';
import {
  BadgeCheck,
  Building2,
  Calculator,
  ClipboardCheck,
  Compass,
  FileSignature,
  FileText,
  Hammer,
  HardHat,
  Handshake,
  ShieldCheck,
  Warehouse,
} from 'lucide-react';
import type { MediaId } from './media';

export type Service = {
  id: string;
  number: string;
  title: string;
  /** Verbe court utilisé dans la frise « méthode ». */
  step: string;
  icon: LucideIcon;
  summary: string;
  intro: string;
  image: MediaId;
  items: { title: string; text: string }[];
};

// Intitulés des 5 domaines et de leurs prestations : fournis par le client.
// Les textes descriptifs expliquent la nature de chaque prestation, sans revendiquer de références.
export const services: Service[] = [
  {
    id: 'etudes-et-conseils',
    number: '01',
    title: 'Études et conseils',
    step: 'Étudier',
    icon: Compass,
    summary: 'Analyses techniques, études de faisabilité et conseils stratégiques en amont du projet.',
    intro:
      'Avant d’engager un projet, chaque décision doit reposer sur des éléments techniques solides. Nous analysons le site, le programme et les contraintes pour éclairer vos choix dès le départ.',
    image: 'essai-sol-terrain-02',
    items: [
      {
        title: 'Analyses techniques',
        text: 'Examen des contraintes du site, du programme et des solutions constructives envisageables.',
      },
      {
        title: 'Études de faisabilité',
        text: 'Vérification de la viabilité technique et économique du projet avant son lancement.',
      },
      {
        title: 'Conseils stratégiques',
        text: 'Recommandations pour orienter les décisions clés : options techniques, phasage, priorités.',
      },
    ],
  },
  {
    id: 'economie-des-projets',
    number: '02',
    title: 'Économie des projets',
    step: 'Estimer',
    icon: Calculator,
    summary: 'Budgétisation, estimation et analyses comparatives des coûts de construction.',
    intro:
      'Maîtriser le coût d’un ouvrage commence dès la conception. Nous construisons des budgets réalistes et comparons les options pour sécuriser votre investissement.',
    image: 'maquette-bim-revit',
    items: [
      {
        title: 'Budgétisation',
        text: 'Élaboration d’un budget prévisionnel cohérent avec le programme et les objectifs du maître d’ouvrage.',
      },
      {
        title: 'Estimation',
        text: 'Évaluation détaillée du coût des travaux à chaque étape de la conception.',
      },
      {
        title: 'Analyses comparatives des coûts',
        text: 'Comparaison des variantes techniques et des offres pour retenir la solution la plus pertinente.',
      },
    ],
  },
  {
    id: 'assistance-maitrise-ouvrage',
    number: '03',
    title: 'Assistance à la maîtrise d’ouvrage',
    step: 'Organiser',
    icon: Handshake,
    summary: 'Organisation, programmation et choix des intervenants aux côtés du maître d’ouvrage.',
    intro:
      'En tant qu’assistant à la maîtrise d’ouvrage (AMO), nous représentons vos intérêts et structurons le projet pour que chaque intervenant travaille dans le bon cadre.',
    image: 'equipe-revue-de-plans',
    items: [
      {
        title: 'Organisation',
        text: 'Mise en place de la gouvernance du projet, des circuits de validation et du calendrier.',
      },
      {
        title: 'Programmation',
        text: 'Formalisation des besoins fonctionnels et techniques dans un programme clair.',
      },
      {
        title: 'Choix des intervenants',
        text: 'Accompagnement dans la consultation et la sélection des concepteurs et des entreprises.',
      },
    ],
  },
  {
    id: 'controle-technique',
    number: '04',
    title: 'Contrôle technique',
    step: 'Contrôler',
    icon: ShieldCheck,
    summary: 'Vérification des documents techniques et de la conformité des réalisations.',
    intro:
      'Un contrôle rigoureux prévient les défauts avant qu’ils ne deviennent coûteux. Nous vérifions les documents puis les ouvrages exécutés au regard des règles de l’art.',
    image: 'ferraillage-dalle-beton',
    items: [
      {
        title: 'Vérification des documents techniques',
        text: 'Revue des plans, notes de calcul et pièces écrites avant leur mise en œuvre.',
      },
      {
        title: 'Vérification de conformité des réalisations',
        text: 'Contrôle sur site de la conformité des ouvrages aux documents approuvés.',
      },
    ],
  },
  {
    id: 'suivi-et-realisation',
    number: '05',
    title: 'Suivi et réalisation',
    step: 'Réaliser',
    icon: HardHat,
    summary: 'Suivi de chantier, ordonnancement, pilotage et réception des travaux.',
    intro:
      'Sur le terrain, nous coordonnons les travaux et veillons au respect de la qualité, des délais et des coûts, jusqu’à la remise de l’ouvrage.',
    image: 'coulage-beton-plancher',
    items: [
      {
        title: 'Suivi de chantier',
        text: 'Présence régulière sur site, comptes rendus et contrôle de l’avancement des travaux.',
      },
      {
        title: 'Ordonnancement',
        text: 'Planification et enchaînement des interventions des différents corps d’état.',
      },
      {
        title: 'Pilotage',
        text: 'Coordination des intervenants et anticipation des aléas pour tenir les objectifs.',
      },
      {
        title: 'Réception',
        text: 'Organisation des opérations de réception et suivi de la levée des réserves.',
      },
    ],
  },
];

export const complementaryMissions: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: 'Études de structures en béton armé',
    text: 'Conception et dimensionnement des ossatures en béton armé.',
    icon: Building2,
  },
  {
    title: 'Études de charpentes métalliques et bois',
    text: 'Conception et dimensionnement des charpentes et structures légères.',
    icon: Warehouse,
  },
  {
    title: 'Contrôle technique des documents',
    text: 'Vérification des plans, notes de calcul et pièces techniques.',
    icon: ClipboardCheck,
  },
  {
    title: 'Exécution des travaux (TCE)',
    text: 'Réalisation des travaux tous corps d’état.',
    icon: Hammer,
  },
  {
    title: 'Appels d’offres',
    text: 'Préparation des dossiers de consultation et analyse des offres.',
    icon: FileText,
  },
  {
    title: 'CCTP et rédaction des marchés',
    text: 'Rédaction des cahiers des clauses techniques et des pièces de marché.',
    icon: FileSignature,
  },
];

export const values: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: 'Qualité',
    text: 'Des ouvrages conformes aux règles de l’art et aux attentes du maître d’ouvrage.',
    icon: BadgeCheck,
  },
  {
    title: 'Professionnalisme',
    text: 'Une relation claire, des engagements tenus et une communication transparente.',
    icon: Handshake,
  },
  {
    title: 'Rigueur',
    text: 'Des méthodes précises, du calcul au contrôle, à chaque étape du projet.',
    icon: ClipboardCheck,
  },
  {
    title: 'Durabilité',
    text: 'Des choix techniques pensés pour la longévité et la bonne tenue des ouvrages.',
    icon: Building2,
  },
];
