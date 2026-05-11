export type Evidence =
  | "EMF 5"
  | "DOTS"
  | "UV"
  | "Spirit Box"
  | "Orbes"
  | "Écriture fantomatique"
  | "Températures glaciales";

export type EvidenceState = "unknown" | "confirmed" | "excluded";

export type EvidenceMap = Record<Evidence, EvidenceState>;

export type Behavior =
  | "Chasse très tôt"
  | "Déplacement rapide"
  | "Déplacement lent"
  | "Accélère en voyant le joueur"
  | "Marche dans le sel"
  | "Ne marche pas dans le sel"
  | "Lance beaucoup d’objets"
  | "Coupe souvent le courant"
  | "Répond seulement seul"
  | "Téléportation suspecte"
  | "Beaucoup d’événements paranormaux"
  | "Peu d’interactions";

export type Ghost = {
  name: string;
  evidences: Evidence[];
  strengths: string[];
  weaknesses: string[];
  behaviors: {
    positive: Behavior[];
    negative: Behavior[];
  };
  tests: string[];
};

export type GameSession = {
  id: string;
  createdAt: number;
  evidences: EvidenceMap;
  behaviors: Behavior[];
  activeTab: GameTab;
};

export type GameTab = "evidences" | "behaviors" | "analysis";

export type GhostAnalysis = {
  ghost: Ghost;
  score: number;
  positiveMatches: Behavior[];
  negativeMatches: Behavior[];
};
