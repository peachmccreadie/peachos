"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Lock, Camera } from "lucide-react";
import { useProgress } from "@/lib/useProgress";
import { Confetti } from "../Confetti";

const CLOSING_LINES = [
  "There is no secret trick to winning Peach's heart.",
  "Think about her when she is not around.",
  "Make plans instead of only talking about them.",
  "Buy her flowers sometimes.",
  "Remember what she likes.",
  "Take her somewhere nice.",
  "Communicate clearly.",
  "Keep your promises.",
  "Make her feel chosen, not convenient.",
  "She does not need perfection.",
  "She needs consistency, thoughtfulness, emotional honesty, and genuine effort.",
];

export function FinalUnlock({ onClose }: { onClose: () => void }) {
  const { allModulesExplored, percentExplored, markModuleExplored, state, acceptMission, resetProgress } =
    useProgress();
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    if (allModulesExplored) markModuleExplored("final-unlock");
  }, [allModulesExplored, markModuleExplored]);

  if (!allModulesExplored) {
    return (
      <div className="flex flex-col items-center gap-4 py-6 text-center">
        <Lock size={32} className="text-cream/50" />
        <p className="text-cream/60">
          Locked until every module on the dashboard has been explored.
        </p>
        <p className="text-sm text-gold">{percentExplored}% explored so far</p>
      </div>
    );
  }

  const handleAccept = () => {
    acceptMission();
    setBurstKey((k) => k + 1);
  };

  const handleRestart = () => {
    resetProgress();
    onClose();
  };

  return (
    <div className="space-y-6 text-center">
      <Confetti burstKey={burstKey} />

      <div>
        <p className="font-serif text-2xl italic text-cream sm:text-3xl">
          Congratulations, Luca.
        </p>
        <p className="mt-1 text-cream/60">You completed the Peach Instruction Manual.</p>
      </div>

      <div className="space-y-2 rounded-2xl border border-gold/20 bg-plum-deep/50 px-5 py-6 text-left">
        {CLOSING_LINES.map((line) => (
          <p key={line} className="text-sm leading-relaxed text-cream/80">
            {line}
          </p>
        ))}
        <p className="pt-3 font-serif italic text-peach">
          Treat the connection like something worth caring for, and Peach will notice.
        </p>
        <p className="text-right text-sm text-gold">— Peach 🍑</p>
      </div>

      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={handleRestart}
          className="focus-ring rounded-full border border-gold/30 px-6 py-2.5 text-sm text-cream/70 transition-colors hover:text-cream"
        >
          Restart Manual
        </button>
        <button
          type="button"
          onClick={handleAccept}
          disabled={state.missionAccepted}
          className="focus-ring rounded-full bg-gradient-to-r from-plum to-peach/30 px-6 py-2.5 text-sm font-medium text-cream ring-1 ring-gold/40 transition-shadow hover:shadow-lg hover:shadow-peach/20 disabled:opacity-70"
        >
          I Accept the Mission
        </button>
      </div>

      {state.missionAccepted && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <p className="font-serif text-lg italic text-sage">Mission accepted. Good luck, Luca.</p>
          <div className="mx-auto flex max-w-sm items-start gap-2 rounded-xl bg-void/40 px-4 py-3 text-left text-xs text-cream/60">
            <Camera size={16} className="mt-0.5 shrink-0 text-gold" />
            <p>
              Before you go… one tiny request. Take a screenshot of this moment and send it to
              Peach. Proof of mission acceptance is highly appreciated and may result in bonus
              affection points. (No pressure… but also, a little pressure.)
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
