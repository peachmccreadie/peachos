"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PartyPopper } from "lucide-react";
import { flowerMessages } from "@/lib/content";
import { useProgress } from "@/lib/useProgress";

const PETAL_COLORS = ["var(--color-peach)", "var(--color-plum)", "var(--color-gold)", "var(--color-peach)", "var(--color-plum)"];

export function FlowerProtocol() {
  const { state, openFlowerMessage, setFlowerUnderstood, markModuleExplored, bumpEasterEgg, notify } =
    useProgress();
  const [bloomPulse, setBloomPulse] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    markModuleExplored("flower-protocol");
  }, [markModuleExplored]);

  const openedCount = state.flowerMessagesOpened.length;
  const allOpened = openedCount >= flowerMessages.length;
  const currentIndex = Math.min(openedCount, flowerMessages.length - 1);
  const latestMessage = openedCount > 0 ? flowerMessages[currentIndex] : null;

  const handleClick = () => {
    setBloomPulse((p) => p + 1);

    if (!allOpened) {
      openFlowerMessage(openedCount);
    }

    const totalClicks = state.easterEggs.flowerClicksTotal + 1;
    bumpEasterEgg("flowerClicksTotal", totalClicks);
    if (totalClicks >= 12 && !state.easterEggs.emergencyFloristUnlocked) {
      bumpEasterEgg("emergencyFloristUnlocked", true);
      notify("Achievement unlocked: Emergency Florist");
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm text-cream/60">
        Click the flower. Each click reveals one thing worth knowing.
      </p>

      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <button
          type="button"
          onClick={handleClick}
          aria-label="Click to bloom the flower and reveal a message"
          className="focus-ring shrink-0 rounded-full"
        >
          <motion.svg
            viewBox="0 0 200 200"
            className="h-40 w-40 sm:h-48 sm:w-48"
            animate={reduceMotion ? undefined : { scale: [1, 1.12, 1] }}
            transition={{ duration: 0.5 }}
            key={bloomPulse}
          >
            <circle cx="100" cy="100" r="14" fill="var(--color-gold)" opacity="0.9" />
            {Array.from({ length: 5 }, (_, i) => {
              const angle = (i * 360) / 5;
              return (
                <g key={i} transform={`rotate(${angle} 100 100)`}>
                  <ellipse
                    cx="100"
                    cy="62"
                    rx="20"
                    ry="34"
                    fill={PETAL_COLORS[i]}
                    opacity={0.35 + Math.min(openedCount, 5) * 0.11}
                    stroke="var(--color-gold)"
                    strokeWidth="0.75"
                    strokeOpacity="0.4"
                  />
                </g>
              );
            })}
            <path
              d="M100 130 Q94 160 100 185"
              stroke="var(--color-sage)"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M100 155 Q112 150 118 138"
              stroke="var(--color-sage)"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              opacity="0.8"
            />
          </motion.svg>
        </button>

        <div className="flex-1 space-y-3">
          <div className="text-xs uppercase tracking-widest text-gold/70">
            {openedCount} of {flowerMessages.length} revealed
          </div>
          <AnimatePresence mode="wait">
            {latestMessage ? (
              <motion.blockquote
                key={currentIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl border border-gold/20 bg-plum-deep/50 px-5 py-4 font-serif text-lg italic leading-relaxed text-peach"
              >
                “{latestMessage}”
              </motion.blockquote>
            ) : (
              <p className="rounded-2xl border border-dashed border-gold/20 px-5 py-4 text-sm text-cream/60">
                Nothing revealed yet. Go on, click it.
              </p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {allOpened && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-4 rounded-2xl bg-sage/10 px-5 py-5 text-center"
          >
            <div className="flex items-center gap-2 text-sage">
              <PartyPopper size={18} />
              <span className="font-medium">Achievement: Certified Flower Supplier</span>
            </div>
            {!state.flowerUnderstood ? (
              <button
                type="button"
                onClick={setFlowerUnderstood}
                className="focus-ring rounded-full bg-plum px-6 py-2.5 text-sm font-medium text-cream ring-1 ring-gold/40 transition-colors hover:bg-plum/80"
              >
                I understand the flower protocol
              </button>
            ) : (
              <p className="text-sm text-cream/60">Protocol understood. She&apos;ll know, somehow.</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
