"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { seededRandom } from "@/lib/prng";

interface Star {
  id: number;
  top: string;
  left: string;
  size: number;
  duration: number;
  delay: number;
}

// Browsers round high-precision percentage/px values when parsing a style
// attribute, which then mismatches React's full-precision re-render during
// hydration. Rounding here up front keeps server and client byte-identical.
const round = (n: number, digits = 4) => Number(n.toFixed(digits));

function useStars(count: number): Star[] {
  return useMemo(
    () =>
      Array.from({ length: count }, (_, id) => ({
        id,
        top: `${round(seededRandom(id * 1.7) * 100)}%`,
        left: `${round(seededRandom(id * 3.1 + 11) * 100)}%`,
        size: round(seededRandom(id * 5.3 + 23) * 2 + 1, 2),
        duration: round(seededRandom(id * 7.9 + 41) * 4 + 3, 2),
        delay: round(seededRandom(id * 2.3 + 59) * 5, 2),
      })),
    [count]
  );
}

/**
 * Fixed full-screen backdrop: blurred gradient blobs + twinkling stars.
 * Purely decorative — aria-hidden, pointer-events disabled.
 */
export function ParticleField() {
  const stars = useStars(50);
  const reduceMotion = useReducedMotion();
  // Framer Motion takes over inline styles on `motion.div` via a ref after
  // mount, which serializes numbers with different precision than React's
  // SSR output and trips a hydration-mismatch warning. Since this field is
  // purely decorative, render the animated stars client-side only.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- must differ from the SSR pass by definition (client-only mount flag), can't be a lazy initializer
    setMounted(true);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-void" aria-hidden="true">
      <div
        className="absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--color-plum) 0%, transparent 70%)" }}
      />
      <div
        className="absolute top-1/3 -right-32 h-[24rem] w-[24rem] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--color-peach) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 left-1/4 h-[22rem] w-[22rem] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--color-gold) 0%, transparent 70%)" }}
      />

      {stars.map((star) =>
        !mounted || reduceMotion ? (
          <div
            key={star.id}
            className="absolute rounded-full bg-cream/50"
            style={{ top: star.top, left: star.left, width: star.size, height: star.size }}
          />
        ) : (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-cream"
            style={{ top: star.top, left: star.left, width: star.size, height: star.size }}
            animate={{ opacity: [0.15, 0.9, 0.15] }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )
      )}
    </div>
  );
}
