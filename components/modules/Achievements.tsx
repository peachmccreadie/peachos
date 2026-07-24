"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Lock, Trophy } from "lucide-react";
import { achievements } from "@/lib/content";
import { useProgress } from "@/lib/useProgress";

export function Achievements() {
  const { markModuleExplored, state } = useProgress();

  useEffect(() => {
    markModuleExplored("achievements");
  }, [markModuleExplored]);

  return (
    <div className="space-y-5">
      <p className="text-sm text-cream/60">
        {state.achievementsUnlocked.length} of {achievements.length} unlocked.
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {achievements.map((a, i) => {
          const unlocked = state.achievementsUnlocked.includes(a.id);
          return (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.04, 0.3) }}
              className={`rounded-2xl border p-4 ${
                unlocked
                  ? "border-gold/40 bg-gradient-to-br from-plum-deep to-plum/40"
                  : "border-gold/10 bg-plum-deep/30"
              }`}
            >
              <div className="mb-2 flex items-center gap-2">
                {unlocked ? (
                  <Trophy size={16} className="text-gold" />
                ) : (
                  <Lock size={16} className="text-cream/50" />
                )}
                <h4 className={`font-serif text-base italic ${unlocked ? "text-cream" : "text-cream/55"}`}>
                  {a.title}
                </h4>
              </div>
              <p className={`text-xs leading-relaxed ${unlocked ? "text-cream/70" : "text-cream/55"}`}>
                {unlocked ? a.description : a.hint}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
