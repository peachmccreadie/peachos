"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { seededRandom } from "@/lib/prng";

interface Piece {
  id: number;
  left: number;
  color: string;
  rotate: number;
  duration: number;
  delay: number;
  drift: number;
}

const COLORS = ["var(--color-peach)", "var(--color-gold)", "var(--color-sage)", "var(--color-cream)"];

/**
 * Peach-colored confetti burst. Mount once near the app root and bump
 * `burstKey` (any changing value) to trigger a new burst.
 */
export function Confetti({ burstKey }: { burstKey: number }) {
  const [active, setActive] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (burstKey === 0) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- starts a timed animation window whenever the external burstKey trigger changes
    setActive(true);
    const t = setTimeout(() => setActive(false), 2600);
    return () => clearTimeout(t);
  }, [burstKey]);

  const pieces: Piece[] = useMemo(
    () =>
      Array.from({ length: 60 }, (_, id) => {
        const seed = burstKey * 1000 + id;
        return {
          id,
          left: seededRandom(seed * 1.3) * 100,
          color: COLORS[id % COLORS.length],
          rotate: seededRandom(seed * 2.9 + 7) * 360,
          duration: seededRandom(seed * 4.1 + 13) * 1.4 + 1.8,
          delay: seededRandom(seed * 6.7 + 29) * 0.4,
          drift: (seededRandom(seed * 8.3 + 37) - 0.5) * 120,
        };
      }),
    [burstKey]
  );

  if (reduceMotion) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[80] overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {active &&
          pieces.map((p) => (
            <motion.span
              key={`${burstKey}-${p.id}`}
              className="absolute top-0 block h-2.5 w-1.5 rounded-sm"
              style={{ left: `${p.left}%`, background: p.color }}
              initial={{ y: -20, x: 0, opacity: 1, rotate: 0 }}
              animate={{ y: "110vh", x: p.drift, opacity: [1, 1, 0], rotate: p.rotate }}
              exit={{ opacity: 0 }}
              transition={{ duration: p.duration, delay: p.delay, ease: "easeIn" }}
            />
          ))}
      </AnimatePresence>
    </div>
  );
}
