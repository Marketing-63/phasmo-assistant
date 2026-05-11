import { Ban, Check, Circle } from "lucide-react";
import { evidences as evidenceList } from "../data/ghosts";
import type { Evidence, EvidenceMap, EvidenceState } from "../types";

type EvidenceSelectorProps = {
  evidences: EvidenceMap;
  onCycleEvidence: (evidence: Evidence) => void;
};

const stateConfig: Record<EvidenceState, { label: string; className: string; icon: typeof Circle }> = {
  unknown: {
    label: "Inconnu",
    className: "border-line bg-panel text-slate-300",
    icon: Circle,
  },
  confirmed: {
    label: "Confirmé",
    className: "border-toxic/70 bg-toxic/15 text-toxic",
    icon: Check,
  },
  excluded: {
    label: "Exclu",
    className: "border-danger/70 bg-danger/15 text-danger",
    icon: Ban,
  },
};

export default function EvidenceSelector({ evidences, onCycleEvidence }: EvidenceSelectorProps) {
  return (
    <section className="space-y-3">
      <div className="grid gap-3">
        {evidenceList.map((evidence) => {
          const state = evidences[evidence];
          const config = stateConfig[state];
          const Icon = config.icon;

          return (
            <button
              key={evidence}
              className={`touch-button flex items-center justify-between gap-3 ${config.className}`}
              onClick={() => onCycleEvidence(evidence)}
            >
              <span className="text-lg">{evidence}</span>
              <span className="flex items-center gap-2 text-sm font-black uppercase">
                <Icon className="h-5 w-5" />
                {config.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
