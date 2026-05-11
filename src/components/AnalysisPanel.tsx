import { Gauge, MinusCircle, PlusCircle } from "lucide-react";
import Suggestions from "./Suggestions";
import type { Behavior, EvidenceMap } from "../types";
import { analyseGame, getSuggestedTests } from "../utils/analyse";

type AnalysisPanelProps = {
  evidences: EvidenceMap;
  selectedBehaviors: Behavior[];
};

export default function AnalysisPanel({ evidences, selectedBehaviors }: AnalysisPanelProps) {
  const results = analyseGame(evidences, selectedBehaviors);
  const suggestions = getSuggestedTests(results, evidences);

  return (
    <section className="space-y-4">
      <div className="rounded-lg border border-line bg-panel p-4">
        <p className="text-sm uppercase tracking-[0.2em] text-toxic/70">Entités possibles</p>
        <p className="mt-1 text-4xl font-black text-white">{results.length}</p>
      </div>

      <Suggestions suggestions={suggestions} />

      <div className="space-y-3">
        {results.map(({ ghost, score, positiveMatches, negativeMatches }) => (
          <article key={ghost.name} className="rounded-lg border border-line bg-panel p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-black text-white">{ghost.name}</h2>
                <p className="mt-1 text-sm text-slate-400">{ghost.evidences.join(" • ")}</p>
              </div>
              <div className="min-w-16 rounded-lg border border-toxic/30 bg-toxic/10 px-3 py-2 text-center">
                <p className="text-xs font-bold text-toxic/80">Score</p>
                <p className="text-xl font-black text-toxic">{score}</p>
              </div>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full rounded-full bg-toxic" style={{ width: `${score}%` }} />
            </div>

            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <InfoRow icon={<Gauge className="h-4 w-4" />} title="Forces" items={ghost.strengths} />
              <InfoRow icon={<MinusCircle className="h-4 w-4" />} title="Faiblesses" items={ghost.weaknesses} />
              {positiveMatches.length > 0 && (
                <InfoRow icon={<PlusCircle className="h-4 w-4 text-toxic" />} title="Renforce" items={positiveMatches} />
              )}
              {negativeMatches.length > 0 && (
                <InfoRow icon={<MinusCircle className="h-4 w-4 text-danger" />} title="Affaiblit" items={negativeMatches} />
              )}
            </div>
          </article>
        ))}

        {results.length === 0 && (
          <div className="rounded-lg border border-danger/40 bg-danger/10 p-4 text-danger">
            Aucune entité ne correspond. Vérifie une preuve exclue ou confirmée.
          </div>
        )}
      </div>
    </section>
  );
}

function InfoRow({ icon, title, items }: { icon: React.ReactNode; title: string; items: string[] }) {
  return (
    <div className="flex gap-2">
      <span className="mt-0.5 text-slate-400">{icon}</span>
      <p>
        <span className="font-bold text-slate-100">{title} : </span>
        {items.join(", ")}
      </p>
    </div>
  );
}
