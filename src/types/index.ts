export interface Ruche {
  id: number;
  nom: string;
  emplacement: string;
  statut: 'active' | 'inactive' | 'maintenance';
  lastVisit: string;
  production: number;
  santeColonie: number;
}

export interface VisiteRuche {
  id: number;
  rucheId: number;
  date: string;
  observations: string;
  photos?: string[];
  temperature: number;
  humidite: number;
  etatReine: 'présente' | 'absente' | 'non-observée';
  presenceVarroa: boolean;
}

export interface ApiculteurTask {
  id: number;
  title: string;
  description: string;
  dateLimite: string;
  priorite: 'basse' | 'moyenne' | 'haute' | 'urgente';
  statut: 'à faire' | 'en cours' | 'terminée';
}

export interface Message {
  id: number;
  expediteur: string;
  destinataire: string;
  contenu: string;
  date: string;
  lu: boolean;
  media?: string;
}

export interface ResourceEducative {
  id: number;
  titre: string;
  description: string;
  categorie: string;
  url: string;
  format: 'article' | 'vidéo' | 'audio' | 'guide';
  niveau: 'débutant' | 'intermédiaire' | 'avancé';
  datePublication: string;
}

export interface Notification {
  id: number;
  titre: string;
  contenu: string;
  date: string;
  type: 'info' | 'alert' | 'warning' | 'success';
  lu: boolean;
}

export interface ProductionStats {
  mois: string;
  valeur: number;
}

export interface SanteColonie {
  mois: string;
  valeur: number;
}
