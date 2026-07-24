"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  CONTENT_MODULE_IDS,
  STORAGE_KEY,
  defaultProgress,
  type DialogueChoice,
  type EasterEggState,
  type ModuleId,
  type ProgressState,
} from "./types";
import { favorites, weeklyQuests } from "./content";

interface ToastItem {
  id: number;
  text: string;
}

interface ProgressContextValue {
  state: ProgressState;
  hydrated: boolean;
  percentExplored: number;
  toasts: ToastItem[];
  markModuleExplored: (id: ModuleId) => void;
  openFlowerMessage: (index: number) => void;
  setFlowerUnderstood: () => void;
  planDate: (id: string) => void;
  viewFavorite: (id: string) => void;
  answerDialogue: (situationId: string, choice: DialogueChoice) => void;
  toggleQuest: (id: string) => void;
  resetQuests: () => void;
  bumpEasterEgg: <K extends keyof EasterEggState>(key: K, value: EasterEggState[K]) => void;
  notify: (text: string) => void;
  acceptMission: () => void;
  resetProgress: () => void;
  totalXp: number;
  isModuleExplored: (id: ModuleId) => boolean;
  allModulesExplored: boolean;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function loadState(): ProgressState {
  if (typeof window === "undefined") return defaultProgress;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    const parsed = JSON.parse(raw);
    return {
      ...defaultProgress,
      ...parsed,
      easterEggs: { ...defaultProgress.easterEggs, ...parsed.easterEggs },
    };
  } catch {
    return defaultProgress;
  }
}

let toastId = 0;

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  // Lazy initializer: reads localStorage synchronously on the client only
  // (loadState() guards on `typeof window`), so no separate mount effect
  // is needed just to hydrate initial state.
  const [state, setState] = useState<ProgressState>(() => loadState());
  const [hydrated] = useState(() => typeof window !== "undefined");
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const pushToast = useCallback((text: string) => {
    const id = ++toastId;
    setToasts((t) => [...t, { id, text }]);
    setTimeout(() => {
      setToasts((t) => t.filter((toast) => toast.id !== id));
    }, 3200);
  }, []);

  const unlockAchievement = useCallback(
    (id: string, title: string) => {
      setState((prev) => {
        if (prev.achievementsUnlocked.includes(id)) return prev;
        return { ...prev, achievementsUnlocked: [...prev.achievementsUnlocked, id] };
      });
      pushToast(`Achievement unlocked: ${title}`);
    },
    [pushToast]
  );

  // Central achievement-evaluation effect: watches several unrelated slices
  // of state and synchronizes the "unlocked" list (plus a toast) whenever
  // one newly qualifies. This is a legitimate cross-field side effect, not
  // a derivable prop->state mirror, so the setState-in-effect rule is
  // suppressed here deliberately.
  useEffect(() => {
    if (!hydrated) return;
    const s = state;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (s.flowerMessagesOpened.length >= 1) unlockAchievement("first-flower", "First Flower");
    if (s.datesPlanned.length >= 1) unlockAchievement("planned-date", "Planned the Date Himself");
    if (s.favoritesViewed.includes("negroni") && s.favoritesViewed.includes("gin-tonic")) {
      unlockAchievement("remembered-cocktail", "Remembered Her Cocktail");
    }
    if (s.datesPlanned.includes("jazz-bar")) unlockAchievement("jazz-night", "Jazz Night");
    if (s.dialogueAnswers["situation-2"]) unlockAchievement("real-question", "Asked a Real Question");
    if (s.dialogueAnswers["situation-3"] === "B") {
      unlockAchievement("communicated", "Communicated Instead of Disappearing");
    }
    if (weeklyQuests.every((q) => s.quests[q.id])) {
      unlockAchievement("kept-promise", "Kept His Promise");
    }
    if (s.favoritesViewed.length >= 10) unlockAchievement("made-her-chosen", "Made Her Feel Chosen");
    if (CONTENT_MODULE_IDS.every((id) => s.exploredModules.includes(id))) {
      unlockAchievement("certified-specialist", "Certified Peach Specialist");
    }
    const otherIds = [
      "first-flower",
      "planned-date",
      "remembered-cocktail",
      "jazz-night",
      "real-question",
      "communicated",
      "kept-promise",
      "made-her-chosen",
      "certified-specialist",
    ];
    if (otherIds.every((id) => s.achievementsUnlocked.includes(id))) {
      unlockAchievement("legendary-luca", "Legendary Luca");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    hydrated,
    state.flowerMessagesOpened.length,
    state.datesPlanned,
    state.favoritesViewed,
    state.dialogueAnswers,
    state.quests,
    state.exploredModules,
    state.achievementsUnlocked.length,
  ]);

  const markModuleExplored = useCallback((id: ModuleId) => {
    setState((prev) => {
      if (prev.exploredModules.includes(id)) return prev;
      return { ...prev, exploredModules: [...prev.exploredModules, id] };
    });
  }, []);

  const openFlowerMessage = useCallback((index: number) => {
    setState((prev) => {
      const opened = prev.flowerMessagesOpened.includes(index)
        ? prev.flowerMessagesOpened
        : [...prev.flowerMessagesOpened, index];
      return { ...prev, flowerMessagesOpened: opened };
    });
  }, []);

  const setFlowerUnderstood = useCallback(() => {
    setState((prev) => ({ ...prev, flowerUnderstood: true }));
  }, []);

  const planDate = useCallback((id: string) => {
    setState((prev) => {
      if (prev.datesPlanned.includes(id)) return prev;
      return { ...prev, datesPlanned: [...prev.datesPlanned, id] };
    });
  }, []);

  const viewFavorite = useCallback((id: string) => {
    setState((prev) => {
      if (prev.favoritesViewed.includes(id)) return prev;
      return { ...prev, favoritesViewed: [...prev.favoritesViewed, id] };
    });
  }, []);

  const answerDialogue = useCallback((situationId: string, choice: DialogueChoice) => {
    setState((prev) => ({
      ...prev,
      dialogueAnswers: { ...prev.dialogueAnswers, [situationId]: choice },
    }));
  }, []);

  const toggleQuest = useCallback(
    (id: string) => {
      setState((prev) => {
        const wasDone = !!prev.quests[id];
        const quest = weeklyQuests.find((q) => q.id === id);
        if (!wasDone && quest) pushToast(quest.reward);
        return { ...prev, quests: { ...prev.quests, [id]: !wasDone } };
      });
    },
    [pushToast]
  );

  const resetQuests = useCallback(() => {
    setState((prev) => ({ ...prev, quests: {} }));
    pushToast("Weekly quests reset. A fresh start, dramatically delivered.");
  }, [pushToast]);

  const bumpEasterEgg = useCallback(
    <K extends keyof EasterEggState>(key: K, value: EasterEggState[K]) => {
      setState((prev) => ({ ...prev, easterEggs: { ...prev.easterEggs, [key]: value } }));
    },
    []
  );

  const acceptMission = useCallback(() => {
    setState((prev) => ({ ...prev, missionAccepted: true }));
  }, []);

  const resetProgress = useCallback(() => {
    setState(defaultProgress);
    window.localStorage.removeItem(STORAGE_KEY);
    pushToast("Manual reset. Every page, blank again.");
  }, [pushToast]);

  const percentExplored = useMemo(() => {
    return Math.round((state.exploredModules.length / CONTENT_MODULE_IDS.length) * 100);
  }, [state.exploredModules.length]);

  const totalXp = useMemo(() => {
    return weeklyQuests.reduce((sum, q) => sum + (state.quests[q.id] ? q.xp : 0), 0);
  }, [state.quests]);

  const isModuleExplored = useCallback(
    (id: ModuleId) => state.exploredModules.includes(id),
    [state.exploredModules]
  );

  const allModulesExplored = useMemo(
    () => CONTENT_MODULE_IDS.every((id) => state.exploredModules.includes(id)),
    [state.exploredModules]
  );

  const value: ProgressContextValue = {
    state,
    hydrated,
    percentExplored,
    toasts,
    markModuleExplored,
    openFlowerMessage,
    setFlowerUnderstood,
    planDate,
    viewFavorite,
    answerDialogue,
    toggleQuest,
    resetQuests,
    bumpEasterEgg,
    acceptMission,
    resetProgress,
    notify: pushToast,
    totalXp,
    isModuleExplored,
    allModulesExplored,
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within a ProgressProvider");
  return ctx;
}

export function favoriteCount() {
  return favorites.length;
}
