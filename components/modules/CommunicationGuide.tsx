"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { dialogueSituations } from "@/lib/content";
import { useProgress } from "@/lib/useProgress";
import type { DialogueChoice } from "@/lib/types";

export function CommunicationGuide() {
  const { markModuleExplored, state, answerDialogue } = useProgress();

  useEffect(() => {
    markModuleExplored("communication");
  }, [markModuleExplored]);

  return (
    <div className="space-y-8">
      <p className="text-sm text-cream/60">
        A few situations. Pick the response that feels closest to what you&apos;d say — then see
        what it communicates.
      </p>

      {dialogueSituations.map((situation, i) => {
        const answer = state.dialogueAnswers[situation.id] as DialogueChoice | undefined;
        return (
          <div key={situation.id} className="space-y-3">
            <div>
              <p className="text-xs uppercase tracking-widest text-gold/70">
                Situation {i + 1}
              </p>
              <p className="mt-1 text-sm text-cream/60">{situation.speaker}</p>
              <p className="font-serif text-xl italic text-peach">{situation.prompt}</p>
            </div>

            <div className="grid gap-2">
              {situation.choices.map((choice) => {
                const selected = answer === choice.key;
                const isBest = choice.key === situation.best;
                return (
                  <button
                    key={choice.key}
                    type="button"
                    onClick={() => answerDialogue(situation.id, choice.key)}
                    className={`focus-ring rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                      selected
                        ? isBest
                          ? "border-sage/50 bg-sage/10 text-cream"
                          : "border-gold/40 bg-plum/40 text-cream"
                        : "border-gold/10 bg-plum-deep/40 text-cream/70 hover:border-gold/30"
                    }`}
                  >
                    <span className="mr-2 font-semibold text-gold">{choice.key}.</span>
                    {choice.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {answer && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl bg-void/40 px-4 py-3 text-sm"
                >
                  <p
                    className={`mb-1 text-xs font-semibold uppercase tracking-wide ${
                      answer === situation.best ? "text-sage" : "text-gold"
                    }`}
                  >
                    {situation.choices.find((c) => c.key === answer)?.tag}
                  </p>
                  <p className="text-cream/70">
                    {situation.choices.find((c) => c.key === answer)?.feedback}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
