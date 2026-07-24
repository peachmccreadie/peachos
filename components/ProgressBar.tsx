"use client";

import { motion, useReducedMotion } from "framer-motion";

interface ProgressBarProps {
  value: number;
  label?: string;
  tone?: "gold" | "sage";
}

export function ProgressBar({ value, label, tone = "gold" }: ProgressBarProps) {
  const reduceMotion = useReducedMotion();
  const barColor = tone === "sage" ? "bg-sage" : "bg-gold";

  return (
    <div className="w-full">
      {label && (
        <div className="mb-1.5 flex items-baseline justify-between text-sm text-cream/70">
          <span>{label}</span>
          <span className="font-medium text-cream">{value}%</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
        className="h-2.5 w-full overflow-hidden rounded-full bg-plum-deep/80 ring-1 ring-gold/15"
      >
        <motion.div
          className={`h-full rounded-full ${barColor}`}
          initial={{ width: reduceMotion ? `${value}%` : 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: reduceMotion ? 0 : 1, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
