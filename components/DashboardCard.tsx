"use client";

import { motion } from "framer-motion";
import { Check, Lock } from "lucide-react";

interface DashboardCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  explored: boolean;
  locked?: boolean;
  onClick: () => void;
  index: number;
}

export function DashboardCard({
  title,
  description,
  icon,
  explored,
  locked,
  onClick,
  index,
}: DashboardCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      onKeyDownCapture={(e) => {
        // framer-motion attaches its own native keydown listener for the
        // whileTap gesture and stops propagation, which silently swallows
        // Enter/Space before React's bubble-phase onKeyDown ever sees it.
        // Handling it in the capture phase runs ahead of that listener.
        if (locked) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          onClick();
        }
      }}
      disabled={locked}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.4) }}
      whileHover={locked ? undefined : { y: -4 }}
      whileTap={locked ? undefined : { scale: 0.98 }}
      className={`focus-ring glass-card group relative flex flex-col items-start gap-3 rounded-2xl p-5 text-left transition-shadow ${
        locked ? "cursor-not-allowed opacity-50" : "hover:shadow-lg hover:shadow-plum/30"
      }`}
    >
      <div className="flex w-full items-start justify-between">
        <div
          className={`rounded-xl p-2.5 transition-colors ${
            locked ? "bg-plum-deep text-cream/40" : "bg-plum-deep text-peach group-hover:bg-plum/70"
          }`}
        >
          {locked ? <Lock size={22} /> : icon}
        </div>
        {explored && !locked && (
          <span className="flex items-center gap-1 rounded-full bg-sage/15 px-2 py-0.5 text-xs font-medium text-sage">
            <Check size={12} /> explored
          </span>
        )}
      </div>
      <h3 className="font-serif text-xl italic text-cream">{title}</h3>
      <p className="text-sm leading-relaxed text-cream/60">{description}</p>
    </motion.button>
  );
}
