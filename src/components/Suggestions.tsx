import { Lightbulb } from "lucide-react";

type SuggestionsProps = {
  suggestions: string[];
};

export default function Suggestions({ suggestions }: SuggestionsProps) {
  if (suggestions.length === 0) return null;

  return (
    <section className="rounded-lg border border-amber/40 bg-amber/10 p-4">
      <div className="mb-3 flex items-center gap-2 text-amber">
        <Lightbulb className="h-5 w-5" />
        <h2 className="font-black">Que tester maintenant ?</h2>
      </div>
      <div className="space-y-2">
        {suggestions.map((suggestion) => (
          <p key={suggestion} className="rounded-md bg-black/20 p-3 text-sm leading-5 text-amber/95">
            {suggestion}
          </p>
        ))}
      </div>
    </section>
  );
}
