import { RotateCcw } from "lucide-react";
import AnalysisPanel from "./AnalysisPanel";
import BehaviorChecklist from "./BehaviorChecklist";
import EvidenceSelector from "./EvidenceSelector";
import type { Behavior, Evidence, GameSession, GameTab } from "../types";

type GameScreenProps = {
  session: GameSession;
  sessionDate: string;
  onNewGame: () => void;
  onCycleEvidence: (evidence: Evidence) => void;
  onToggleBehavior: (behavior: Behavior) => void;
  onTabChange: (tab: GameTab) => void;
};

const tabs: Array<{ id: GameTab; label: string }> = [
  { id: "evidences", label: "Preuves" },
  { id: "behaviors", label: "Comportements" },
  { id: "analysis", label: "Analyse" },
];

export default function GameScreen({
  session,
  sessionDate,
  onNewGame,
  onCycleEvidence,
  onToggleBehavior,
  onTabChange,
}: GameScreenProps) {
  return (
    <main className="screen-shell gap-4">
      <header className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-toxic/70">Partie {sessionDate}</p>
          <h1 className="text-2xl font-black text-white">Phasmo Assistant</h1>
        </div>
        <button
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-panel text-slate-200"
          onClick={onNewGame}
          aria-label="Nouvelle partie"
          title="Nouvelle partie"
        >
          <RotateCcw className="h-5 w-5" />
        </button>
      </header>

      <nav className="grid grid-cols-3 rounded-lg border border-line bg-panel p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`min-h-11 rounded-md px-2 text-sm font-bold transition ${
              session.activeTab === tab.id ? "bg-toxic text-ink" : "text-slate-300"
            }`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {session.activeTab === "evidences" && (
        <EvidenceSelector evidences={session.evidences} onCycleEvidence={onCycleEvidence} />
      )}
      {session.activeTab === "behaviors" && (
        <BehaviorChecklist selected={session.behaviors} onToggleBehavior={onToggleBehavior} />
      )}
      {session.activeTab === "analysis" && (
        <AnalysisPanel evidences={session.evidences} selectedBehaviors={session.behaviors} />
      )}
    </main>
  );
}
