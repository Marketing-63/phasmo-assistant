import { behaviors, evidences, ghosts } from "../data/ghosts";
import type { Behavior, Evidence, EvidenceMap, EvidenceState, GhostAnalysis } from "../types";

export const STORAGE_KEY = "phasmo-assistant-session";

export function createInitialEvidences(): EvidenceMap {
  return evidences.reduce((acc, evidence) => {
    acc[evidence] = "unknown";
    return acc;
  }, {} as EvidenceMap);
}

export function createNewSession() {
  return {
    id: crypto.randomUUID(),
    createdAt: Date.now(),
    evidences: createInitialEvidences(),
    behaviors: [] as Behavior[],
    activeTab: "evidences" as const,
  };
}

export function nextEvidenceState(state: EvidenceState): EvidenceState {
  if (state === "unknown") return "confirmed";
  if (state === "confirmed") return "excluded";
  return "unknown";
}

export function analyseGame(evidenceMap: EvidenceMap, selectedBehaviors: Behavior[]): GhostAnalysis[] {
  const confirmed = evidences.filter((evidence) => evidenceMap[evidence] === "confirmed");
  const excluded = evidences.filter((evidence) => evidenceMap[evidence] === "excluded");

  return ghosts
    .filter((ghost) => confirmed.every((evidence) => ghost.evidences.includes(evidence)))
    .filter((ghost) => excluded.every((evidence) => !ghost.evidences.includes(evidence)))
    .map((ghost) => {
      const positiveMatches = selectedBehaviors.filter((behavior) => ghost.behaviors.positive.includes(behavior));
      const negativeMatches = selectedBehaviors.filter((behavior) => ghost.behaviors.negative.includes(behavior));
      const evidenceScore = confirmed.filter((evidence) => ghost.evidences.includes(evidence)).length * 20;
      const score = Math.max(0, Math.min(100, 50 + evidenceScore + positiveMatches.length * 10 - negativeMatches.length * 15));

      return { ghost, score, positiveMatches, negativeMatches };
    })
    .sort((a, b) => b.score - a.score || a.ghost.name.localeCompare(b.ghost.name));
}

export function getSuggestedTests(results: GhostAnalysis[], evidenceMap: EvidenceMap): string[] {
  const possibleNames = new Set(results.map((result) => result.ghost.name));
  const possibleEvidence = new Set<Evidence>();

  results.forEach((result) => {
    result.ghost.evidences.forEach((evidence) => {
      if (evidenceMap[evidence] === "unknown") possibleEvidence.add(evidence);
    });
  });

  const suggestions: string[] = [];

  if (possibleNames.has("Spectre")) suggestions.push("Tester le sel si Spectre est encore possible.");
  if (possibleNames.has("Mimic")) suggestions.push("Vérifier les orbes si Mimic est encore possible.");
  if (["Revenant", "Djinn", "Hantu", "Raiju"].some((name) => possibleNames.has(name))) {
    suggestions.push("Observer la vitesse en chasse si Revenant, Djinn, Hantu ou Raiju sont possibles.");
  }
  if (possibleEvidence.has("Spirit Box")) suggestions.push("Tester Spirit Box seul dans le noir.");
  if (possibleEvidence.has("Écriture fantomatique")) suggestions.push("Poser un livre et patienter hors de la pièce.");
  if (possibleEvidence.has("DOTS")) suggestions.push("Poser DOTS et vérifier aussi à la caméra.");
  if (possibleEvidence.has("UV")) suggestions.push("Vérifier les UV après portes, fenêtres ou interrupteurs.");
  if (possibleEvidence.has("Températures glaciales")) suggestions.push("Surveiller la température dans la pièce favorite.");
  if (possibleNames.has("Esprit")) suggestions.push("Utiliser l’encens et mesurer le délai avant la prochaine chasse.");

  const ghostSpecific = results.slice(0, 3).flatMap((result) => result.ghost.tests.slice(0, 1));
  return Array.from(new Set([...suggestions, ...ghostSpecific])).slice(0, 7);
}

export function normalizeSavedSession(value: unknown) {
  if (!value || typeof value !== "object") return null;
  const saved = value as Partial<ReturnType<typeof createNewSession>>;
  const evidenceMap = createInitialEvidences();

  if (saved.evidences) {
    evidences.forEach((evidence) => {
      const state = saved.evidences?.[evidence];
      if (state === "unknown" || state === "confirmed" || state === "excluded") {
        evidenceMap[evidence] = state;
      }
    });
  }

  return {
    id: typeof saved.id === "string" ? saved.id : crypto.randomUUID(),
    createdAt: typeof saved.createdAt === "number" ? saved.createdAt : Date.now(),
    evidences: evidenceMap,
    behaviors: Array.isArray(saved.behaviors)
      ? saved.behaviors.filter((behavior): behavior is Behavior => behaviors.includes(behavior as Behavior))
      : [],
    activeTab:
      saved.activeTab === "evidences" || saved.activeTab === "behaviors" || saved.activeTab === "analysis"
        ? saved.activeTab
        : "evidences",
  };
}
