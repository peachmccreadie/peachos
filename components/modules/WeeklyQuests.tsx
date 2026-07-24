"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Check, RotateCcw } from "lucide-react";
import { weeklyQuests, weeklyQuestsNote } from "@/lib/content";
import { useProgress } from "@/lib/useProgress";

export function WeeklyQuests() {
  const { markModuleExplored, state, toggleQuest, resetQuests, totalXp } = useProgress();

  useEffect(() => {
    markModuleExplored("weekly-quests");
  }, [markModuleExplored]);

  const maxXp = weeklyQuests.reduce((sum, q) => sum + q.xp, 0);
  const completedCount = weeklyQuests.filter((q) => state.quests[q.id]).length;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-cream/60">
            {completedCount} of {weeklyQuests.length} complete
          </p>
          <p className="text-xs text-gold">Relationship XP: {totalXp} / {maxXp}</p>
        </div>
        <button
          type="button"
          onClick={resetQuests}
          className="focus-ring flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-cream/50 transition-colors hover:text-cream/80"
        >
          <RotateCcw size={12} /> Reset week
        </button>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-plum-deep/80 ring-1 ring-gold/15">
        <motion.div
          className="h-full rounded-full bg-gold"
          animate={{ width: `${(totalXp / maxXp) * 100}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <ul className="space-y-2">
        {weeklyQuests.map((quest) => {
          const done = !!state.quests[quest.id];
          return (
            <li key={quest.id}>
              <button
                type="button"
                onClick={() => toggleQuest(quest.id)}
                aria-pressed={done}
                className={`focus-ring flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                  done
                    ? "border-sage/40 bg-sage/10"
                    : "border-gold/10 bg-plum-deep/40 hover:border-gold/30"
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                    done ? "border-sage bg-sage text-void" : "border-cream/30"
                  }`}
                >
                  {done && <Check size={13} />}
                </span>
                <span className="flex-1">
                  <span className={`block text-sm ${done ? "text-cream/60 line-through" : "text-cream"}`}>
                    {quest.label}
                  </span>
                  <span className="block text-[11px] text-gold/60">
                    +{quest.xp} XP · {quest.reward}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <p className="text-xs italic text-cream/55">{weeklyQuestsNote}</p>
    </div>
  );
}
