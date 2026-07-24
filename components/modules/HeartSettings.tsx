"use client";

import { useEffect } from "react";
import { heartMeters, heartSettingsMessage, heartSettingsNote } from "@/lib/content";
import { useProgress } from "@/lib/useProgress";

export function HeartSettings() {
  const { markModuleExplored } = useProgress();

  useEffect(() => {
    markModuleExplored("heart-settings");
  }, [markModuleExplored]);

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        {heartMeters.map((meter) => (
          <ProgressBarRow key={meter.label} label={meter.label} value={meter.value} tone={meter.tone} />
        ))}
      </div>

      <blockquote className="rounded-2xl border border-gold/20 bg-plum-deep/50 px-5 py-4 font-serif text-lg italic text-peach">
        “{heartSettingsMessage}”
      </blockquote>

      <p className="text-sm text-cream/50">{heartSettingsNote}</p>
    </div>
  );
}

function ProgressBarRow({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "good" | "neutral";
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between text-sm">
        <span className="text-cream/80">{label}</span>
        <span className="font-medium text-cream">{value}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
        className="h-2.5 w-full overflow-hidden rounded-full bg-plum-deep/80 ring-1 ring-gold/15"
      >
        <div
          className={`h-full rounded-full transition-[width] duration-1000 ease-out ${
            tone === "good" ? "bg-sage" : "bg-gold/60"
          }`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
