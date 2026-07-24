"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { PeachLogo } from "./PeachLogo";

const LOADING_LINES = [
  "Loading personality…",
  "Loading sarcasm…",
  "Loading soft girl era…",
  "Loading romantic expectations…",
  "Loading patience…",
  "System ready.",
];

export function WelcomeScreen({ onEnter }: { onEnter: () => void }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [showButton, setShowButton] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      const t = setTimeout(() => {
        setVisibleLines(LOADING_LINES.length);
        setShowButton(true);
      }, 0);
      return () => clearTimeout(t);
    }
    if (visibleLines >= LOADING_LINES.length) {
      const t = setTimeout(() => setShowButton(true), 400);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setVisibleLines((v) => v + 1), 480);
    return () => clearTimeout(t);
  }, [visibleLines, reduceMotion]);

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center px-6 py-12 text-center">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-6"
      >
        <PeachLogo className="h-16 w-16 sm:h-20 sm:w-20" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="font-serif text-5xl italic tracking-tight text-cream sm:text-7xl"
      >
        PEACH OS
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-3 text-xs uppercase tracking-[0.35em] text-gold"
      >
        Version 38.07
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="mt-4 max-w-sm text-balance text-base text-cream/70 sm:text-lg"
      >
        Official Instruction Manual for Luca
      </motion.p>

      <div className="mt-10 mb-6 min-h-40 w-full max-w-xs font-mono text-sm text-cream/60 sm:text-base">
        <AnimatePresence>
          {LOADING_LINES.slice(0, visibleLines).map((line, i) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={
                i === LOADING_LINES.length - 1 && visibleLines === LOADING_LINES.length
                  ? "mt-2 font-semibold text-sage"
                  : "mt-2"
              }
            >
              {line}
            </motion.p>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showButton && (
          <motion.button
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onEnter}
            onKeyDownCapture={(e) => {
              // framer-motion attaches its own native keydown listener for
              // the whileTap gesture and stops propagation, which silently
              // swallows Enter/Space before React's bubble-phase onKeyDown
              // ever sees it. Handling it in the capture phase runs ahead
              // of that listener.
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.stopPropagation();
                onEnter();
              }
            }}
            className="focus-ring rounded-full bg-gradient-to-r from-plum via-plum to-peach/30 px-9 py-4 font-serif text-lg italic text-cream shadow-lg shadow-plum/40 ring-1 ring-gold/40 transition-shadow hover:shadow-xl hover:shadow-peach/20"
          >
            Enter Peach OS
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
