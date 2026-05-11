import { RadioTower } from "lucide-react";

type HomeScreenProps = {
  hasSave: boolean;
  onNewGame: () => void;
  onResume: () => void;
};

export default function HomeScreen({ hasSave, onNewGame, onResume }: HomeScreenProps) {
  return (
    <main className="screen-shell justify-between">
      <section className="pt-16">
        <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-xl border border-toxic/40 bg-toxic/10 shadow-glow">
          <RadioTower className="h-8 w-8 text-toxic" />
        </div>
        <p className="mb-3 text-sm uppercase tracking-[0.24em] text-toxic/80">Journal intelligent</p>
        <h1 className="text-5xl font-black leading-none text-white">Phasmo Assistant</h1>
        <p className="mt-5 max-w-xs text-lg leading-7 text-slate-300">Journal intelligent pour Phasmophobia.</p>
      </section>

      <section className="space-y-3 pb-8">
        <button
          className="touch-button w-full border-toxic/60 bg-toxic text-center text-lg font-black text-ink shadow-glow"
          onClick={onNewGame}
        >
          Nouvelle partie
        </button>
        {hasSave && (
          <button
            className="touch-button w-full bg-panel text-center text-base text-slate-100"
            onClick={onResume}
          >
            Reprendre la partie
          </button>
        )}
      </section>
    </main>
  );
}
