import { 
  Ruche, 
  VisiteRuche, 
  ApiculteurTask, 
  Message, 
  ResourceEducative,
  Notification,
  ProductionStats,
  SanteColonie
} from '../types';

export const ruches: Ruche[] = [
  {
    id: 1,
    nom: 'Ruche Lavande',
    emplacement: 'Champ Nord',
    statut: 'active',
    lastVisit: '2025-08-27',
    production: 85,
    santeColonie: 92
  },
  {
    id: 2,
    nom: 'Ruche Tournesol',
    emplacement: 'Verger Est',
    statut: 'active',
    lastVisit: '2025-09-01',
    production: 78,
    santeColonie: 88
  },
  {
    id: 3,
    nom: 'Ruche Tilleul',
    emplacement: 'Colline Sud',
    statut: 'maintenance',
    lastVisit: '2025-08-15',
    production: 45,
    santeColonie: 67
  },
  {
    id: 4,
    nom: 'Ruche Acacia',
    emplacement: 'Prairie Ouest',
    statut: 'active',
    lastVisit: '2025-08-30',
    production: 92,
    santeColonie: 95
  },
  {
    id: 5,
    nom: 'Ruche Châtaignier',
    emplacement: 'Forêt Nord',
    statut: 'inactive',
    lastVisit: '2025-07-23',
    production: 30,
    santeColonie: 42
  }
];

export const visites: VisiteRuche[] = [
  {
    id: 1,
    rucheId: 1,
    date: '2025-08-27',
    observations: 'Colonies en très bon état. Nombreuses butineuses actives.',
    photos: [
      'https://images.unsplash.com/photo-1590844051590-52859288e46d?q=80&w=1074&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1576526364327-3d1731056546?q=80&w=1374&auto=format&fit=crop'
    ],
    temperature: 24.5,
    humidite: 65,
    etatReine: 'présente',
    presenceVarroa: false
  },
  {
    id: 2,
    rucheId: 2,
    date: '2025-09-01',
    observations: 'Bonne activité observée. Cadres bien remplis de miel.',
    photos: [
      'https://images.unsplash.com/photo-1508717799463-5be4412be539?q=80&w=1192&auto=format&fit=crop'
    ],
    temperature: 23.2,
    humidite: 68,
    etatReine: 'présente',
    presenceVarroa: false
  },
  {
    id: 3,
    rucheId: 3,
    date: '2025-08-15',
    observations: 'Signes de faiblesse dans la colonie. Présence de varroa détectée.',
    photos: [
      'https://images.unsplash.com/photo-1589643715163-2ba067e3552b?q=80&w=1170&auto=format&fit=crop'
    ],
    temperature: 26.1,
    humidite: 62,
    etatReine: 'présente',
    presenceVarroa: true
  },
  {
    id: 4,
    rucheId: 4,
    date: '2025-08-30',
    observations: 'Excellente activité, forte population. Production de miel exceptionnelle.',
    photos: [
      'https://images.unsplash.com/photo-1611691934391-5b3e740e0aad?q=80&w=1170&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1525278070609-779c7adb7b71?q=80&w=1287&auto=format&fit=crop'
    ],
    temperature: 22.8,
    humidite: 70,
    etatReine: 'présente',
    presenceVarroa: false
  },
  {
    id: 5,
    rucheId: 5,
    date: '2025-07-23',
    observations: 'Colonie faible. Population réduite. Traces d'infestation.',
    photos: [
      'https://images.unsplash.com/photo-1599767713837-7e730e3429a9?q=80&w=1170&auto=format&fit=crop'
    ],
    temperature: 27.3,
    humidite: 58,
    etatReine: 'non-observée',
    presenceVarroa: true
  }
];

export const tasks: ApiculteurTask[] = [
  {
    id: 1,
    title: 'Traitement anti-varroa',
    description: 'Appliquer le traitement Apivar sur les ruches 3 et 5',
    dateLimite: '2025-09-10',
    priorite: 'haute',
    statut: 'à faire'
  },
  {
    id: 2,
    title: 'Récolte de miel',
    description: 'Préparer l'extraction du miel des ruches 1, 2 et 4',
    dateLimite: '2025-09-15',
    priorite: 'moyenne',
    statut: 'à faire'
  },
  {
    id: 3,
    title: 'Préparer nourrissement hivernal',
    description: 'Préparer le sirop pour toutes les ruches en prévision de l'hiver',
    dateLimite: '2025-10-05',
    priorite: 'basse',
    statut: 'à faire'
  },
  {
    id: 4,
    title: 'Maintenance des cadres',
    description: 'Remplacer les vieux cadres et réparer les structures endommagées',
    dateLimite: '2025-09-20',
    priorite: 'moyenne',
    statut: 'en cours'
  },
  {
    id: 5,
    title: 'Formation nouveaux apiculteurs',
    description: 'Préparer le matériel pour la session pratique avec les nouveaux membres',
    dateLimite: '2025-09-08',
    priorite: 'urgente',
    statut: 'en cours'
  }
];

export const messages: Message[] = [
  {
    id: 1,
    expediteur: 'Marc Dupont',
    destinataire: 'Utilisateur Actuel',
    contenu: 'Bonjour, j\'ai terminé l\'inspection des ruches du secteur est. Tout est en ordre, mais j\'ai remarqué que la ruche Tilleul présente des signes d\'infestation. Pouvez-vous vérifier?',
    date: '2025-09-03 08:45',
    lu: true
  },
  {
    id: 2,
    expediteur: 'Sophie Laurent',
    destinataire: 'Utilisateur Actuel',
    contenu: 'La commande de matériel est arrivée. Les nouveaux enfumoirs et les cadres sont disponibles au local technique.',
    date: '2025-09-02 14:20',
    lu: true
  },
  {
    id: 3,
    expediteur: 'Administration',
    destinataire: 'Utilisateur Actuel',
    contenu: 'Rappel: La réunion mensuelle des apiculteurs aura lieu ce vendredi à 18h. À l\'ordre du jour: préparation de la saison de récolte.',
    date: '2025-09-02 10:15',
    lu: false,
    media: 'https://images.unsplash.com/photo-1679960635567-61c7732a0932?q=80&w=1287&auto=format&fit=crop'
  },
  {
    id: 4,
    expediteur: 'Thomas Bernard',
    destinataire: 'Utilisateur Actuel',
    contenu: 'J\'ai constaté des traces de prédation près des ruches du verger. Probablement un blaireau. Il faudrait renforcer les protections.',
    date: '2025-09-01 16:30',
    lu: false
  },
  {
    id: 5,
    expediteur: 'Utilisateur Actuel',
    destinataire: 'Administration',
    contenu: 'Pourriez-vous m\'envoyer le planning des rotations de surveillance pour le mois de septembre?',
    date: '2025-09-01 11:05',
    lu: true
  }
];

export const resources: ResourceEducative[] = [
  {
    id: 1,
    titre: 'Guide complet du traitement contre le varroa',
    description: 'Comment identifier, prévenir et traiter efficacement les infestations de varroa dans vos ruches.',
    categorie: 'Santé des abeilles',
    url: '#',
    format: 'guide',
    niveau: 'intermédiaire',
    datePublication: '2025-07-15'
  },
  {
    id: 2,
    titre: 'Techniques modernes d\'extraction du miel',
    description: 'Découvrez les méthodes les plus efficaces pour extraire le miel tout en préservant sa qualité.',
    categorie: 'Production',
    url: '#',
    format: 'vidéo',
    niveau: 'avancé',
    datePublication: '2025-08-10'
  },
  {
    id: 3,
    titre: 'Les bases de l\'apiculture pour débutants',
    description: 'Tout ce que vous devez savoir pour commencer votre activité d\'apiculteur.',
    categorie: 'Formation',
    url: '#',
    format: 'article',
    niveau: 'débutant',
    datePublication: '2025-06-22'
  },
  {
    id: 4,
    titre: 'Reconnaître et prévenir l\'essaimage',
    description: 'Comment anticiper et gérer le phénomène naturel d\'essaimage des colonies.',
    categorie: 'Gestion des ruches',
    url: '#',
    format: 'audio',
    niveau: 'intermédiaire',
    datePublication: '2025-08-05'
  },
  {
    id: 5,
    titre: 'Préparation des ruches pour l\'hiver',
    description: 'Guide pratique pour assurer la survie de vos colonies pendant la période hivernale.',
    categorie: 'Saisonnalité',
    url: '#',
    format: 'article',
    niveau: 'intermédiaire',
    datePublication: '2025-08-30'
  }
];

export const notifications: Notification[] = [
  {
    id: 1,
    titre: 'Alerte météo',
    contenu: 'Fortes précipitations prévues demain. Vérifiez que vos ruches sont bien protégées.',
    date: '2025-09-03 07:00',
    type: 'warning',
    lu: false
  },
  {
    id: 2,
    titre: 'Nouvelle ressource disponible',
    contenu: 'Un nouveau guide sur le nourrissement automnal est disponible dans la bibliothèque.',
    date: '2025-09-02 14:30',
    type: 'info',
    lu: false
  },
  {
    id: 3,
    titre: 'Tâche accomplie',
    contenu: 'L\'inspection mensuelle des ruches du secteur nord a été complétée.',
    date: '2025-09-01 16:45',
    type: 'success',
    lu: true
  },
  {
    id: 4,
    titre: 'Rappel d\'entretien',
    contenu: 'Il est temps de renouveler les cadres de la ruche Châtaignier.',
    date: '2025-08-30 09:15',
    type: 'info',
    lu: true
  }
];

export const productionData: ProductionStats[] = [
  { mois: 'Avril', valeur: 42 },
  { mois: 'Mai', valeur: 63 },
  { mois: 'Juin', valeur: 75 },
  { mois: 'Juillet', valeur: 85 },
  { mois: 'Août', valeur: 92 },
  { mois: 'Septembre', valeur: 68 }
];

export const santeData: SanteColonie[] = [
  { mois: 'Avril', valeur: 85 },
  { mois: 'Mai', valeur: 88 },
  { mois: 'Juin', valeur: 90 },
  { mois: 'Juillet', valeur: 87 },
  { mois: 'Août', valeur: 83 },
  { mois: 'Septembre', valeur: 85 }
];
