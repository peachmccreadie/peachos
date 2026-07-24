"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { favorites } from "@/lib/content";
import { useProgress } from "@/lib/useProgress";

export function Favorites() {
  const { markModuleExplored, viewFavorite, state } = useProgress();
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});

  useEffect(() => {
    markModuleExplored("favorites");
  }, [markModuleExplored]);

  const toggle = (id: string) => {
    setFlipped((f) => ({ ...f, [id]: !f[id] }));
    viewFavorite(id);
  };

  return (
    <div className="space-y-5">
      <p className="text-sm text-cream/60">
        A shelf of small things Peach likes. Click each one for a note.
      </p>
      <p className="text-xs text-cream/60">
        {state.favoritesViewed.length} of {favorites.length} explored
      </p>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {favorites.map((item) => {
          const isOpen = !!flipped[item.id];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className="focus-ring group relative min-h-[6.5rem] rounded-2xl border border-gold/15 bg-plum-deep/50 p-3 text-left transition-colors hover:border-gold/40"
              aria-expanded={isOpen}
            >
              <motion.div
                initial={false}
                animate={{ opacity: isOpen ? 0 : 1 }}
                className={isOpen ? "pointer-events-none" : ""}
              >
                <span className="text-sm font-medium text-cream">{item.title}</span>
                <span className="mt-1 block text-[10px] uppercase tracking-wide text-gold/80">
                  {item.category}
                </span>
              </motion.div>
              {isOpen && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 flex items-center p-3 text-xs leading-relaxed text-peach"
                >
                  {item.note}
                </motion.p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
