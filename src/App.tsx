import { useEffect, useMemo, useState } from "react";
import GameScreen from "./components/GameScreen";
import HomeScreen from "./components/HomeScreen";
import type { Behavior, Evidence, GameSession, GameTab } from "./types";
import { createNewSession, nextEvidenceState, normalizeSavedSession, STORAGE_KEY } from "./utils/analyse";

type Screen = "home" | "game";

export default function App() {
  const [session, setSession] = useState<GameSession | null>(null);
  const [screen, setScreen] = useState<Screen>("home");
  const [hasSave, setHasSave] = useState(false);

  useEffect(() => {
    setHasSave(localStorage.getItem(STORAGE_KEY) !== null);
  }, []);

  useEffect(() => {
    if (!session) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    setHasSave(true);
  }, [session]);

  const sessionDate = useMemo(() => {
    if (!session?.createdAt) return "";
    return new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit" }).format(session.createdAt);
  }, [session?.createdAt]);

  function resetGame() {
    const freshSession = createNewSession();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(freshSession));
    setSession(freshSession);
    setHasSave(true);
    setScreen("game");
  }

  function resumeGame() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;

    try {
      const parsed = normalizeSavedSession(JSON.parse(raw));
      if (parsed) {
        setSession(parsed);
        setScreen("game");
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
      setHasSave(false);
    }
  }

  function cycleEvidence(evidence: Evidence) {
    setSession((current) => {
      if (!current) return current;
      return {
        ...current,
        evidences: {
          ...current.evidences,
          [evidence]: nextEvidenceState(current.evidences[evidence]),
        },
      };
    });
  }

  function toggleBehavior(behavior: Behavior) {
    setSession((current) => {
      if (!current) return current;
      const exists = current.behaviors.includes(behavior);
      return {
        ...current,
        behaviors: exists
          ? current.behaviors.filter((item) => item !== behavior)
          : [...current.behaviors, behavior],
      };
    });
  }

  function setActiveTab(activeTab: GameTab) {
    setSession((current) => (current ? { ...current, activeTab } : current));
  }

  if (screen === "home" || !session) {
    return <HomeScreen hasSave={hasSave} onNewGame={resetGame} onResume={resumeGame} />;
  }

  return (
    <GameScreen
      session={session}
      sessionDate={sessionDate}
      onNewGame={resetGame}
      onCycleEvidence={cycleEvidence}
      onToggleBehavior={toggleBehavior}
      onTabChange={setActiveTab}
    />
  );
}
