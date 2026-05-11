import { CheckSquare, Square } from "lucide-react";
import { behaviors } from "../data/ghosts";
import type { Behavior } from "../types";

type BehaviorChecklistProps = {
  selected: Behavior[];
  onToggleBehavior: (behavior: Behavior) => void;
};

export default function BehaviorChecklist({ selected, onToggleBehavior }: BehaviorChecklistProps) {
  return (
    <section className="space-y-3">
      {behaviors.map((behavior) => {
        const checked = selected.includes(behavior);
        const Icon = checked ? CheckSquare : Square;

        return (
          <button
            key={behavior}
            className={`touch-button flex w-full items-center gap-3 ${
              checked ? "border-toxic/70 bg-toxic/15 text-toxic" : "bg-panel text-slate-200"
            }`}
            onClick={() => onToggleBehavior(behavior)}
          >
            <Icon className="h-6 w-6 shrink-0" />
            <span className="text-base leading-5">{behavior}</span>
          </button>
        );
      })}
    </section>
  );
}
