"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Flower2,
  CalendarHeart,
  Star,
  MessageCircle,
  LifeBuoy,
  ListChecks,
  Trophy,
  Sparkles,
  RotateCcw,
  Disc3,
} from "lucide-react";
import { PeachLogo } from "./PeachLogo";
import { ProgressBar } from "./ProgressBar";
import { DashboardCard } from "./DashboardCard";
import { useProgress } from "@/lib/useProgress";
import { dashboardModules } from "@/lib/content";
import type { ModuleId } from "@/lib/types";

const MODULE_ICONS: Record<ModuleId, React.ReactNode> = {
  "heart-settings": <Heart size={22} />,
  "flower-protocol": <Flower2 size={22} />,
  "date-planner": <CalendarHeart size={22} />,
  favorites: <Star size={22} />,
  communication: <MessageCircle size={22} />,
  troubleshooting: <LifeBuoy size={22} />,
  "weekly-quests": <ListChecks size={22} />,
  achievements: <Trophy size={22} />,
  "final-unlock": <Sparkles size={22} />,
};

export function Dashboard({ onOpenModule }: { onOpenModule: (id: ModuleId) => void }) {
  const {
    percentExplored,
    isModuleExplored,
    allModulesExplored,
    resetProgress,
    state,
    bumpEasterEgg,
    notify,
  } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);
  const [vinylSpinning, setVinylSpinning] = useState(false);

  const handleLogoClick = () => {
    const next = state.easterEggs.peachLogoClicks + 1;
    bumpEasterEgg("peachLogoClicks", next);
    if (next === 5 && !state.easterEggs.secretFactSeen) {
      bumpEasterEgg("secretFactSeen", true);
      notify("Secret fact: Peach may steal your fries even after saying she is not hungry.");
    }
  };

  const handleVinylClick = () => {
    setVinylSpinning((v) => !v);
    if (!state.easterEggs.vinylPlayed) {
      bumpEasterEgg("vinylPlayed", true);
      notify("A very subtle vinyl spins. No copyrighted jazz was harmed.");
    }
  };

  const handleDoNotPress = () => {
    bumpEasterEgg("doNotPressClicked", true);
    notify("Luca, you were warned. Your next mission is to bring me flowers.");
  };

  return (
    <div className="relative mx-auto w-full max-w-5xl px-4 pb-24 pt-8 sm:px-6 sm:pt-12">
      <header className="mb-10 flex flex-col items-center text-center">
        <button
          type="button"
          onClick={handleLogoClick}
          aria-label="Peach OS logo"
          className="focus-ring mb-4 rounded-full p-1"
        >
          <PeachLogo className="h-12 w-12 transition-transform hover:scale-110" />
        </button>
        <h1 className="font-serif text-3xl italic text-cream sm:text-4xl">Peach OS</h1>
        <p className="mt-1 text-sm text-cream/50">Dashboard — pick a module to explore</p>

        <div className="mt-6 w-full max-w-xs">
          <ProgressBar value={percentExplored} label="Manual explored" />
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {dashboardModules.map((mod, i) => (
          <DashboardCard
            key={mod.id}
            index={i}
            title={mod.title}
            description={mod.description}
            icon={MODULE_ICONS[mod.id]}
            explored={isModuleExplored(mod.id)}
            onClick={() => onOpenModule(mod.id)}
          />
        ))}

        <DashboardCard
          index={dashboardModules.length}
          title="Final Unlock"
          description={
            allModulesExplored
              ? "Everything is open. This is the part you've been working toward."
              : "Locked until every module above has been explored."
          }
          icon={MODULE_ICONS["final-unlock"]}
          explored={isModuleExplored("final-unlock")}
          locked={!allModulesExplored}
          onClick={() => onOpenModule("final-unlock")}
        />
      </div>

      <footer className="mt-14 flex flex-col items-center gap-4 text-center text-xs text-cream/30">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (confirmReset) {
                resetProgress();
                setConfirmReset(false);
              } else {
                setConfirmReset(true);
                setTimeout(() => setConfirmReset(false), 4000);
              }
            }}
            className="focus-ring flex items-center gap-1.5 rounded-full px-3 py-1.5 text-cream/60 transition-colors hover:text-cream/80"
          >
            <RotateCcw size={13} />
            {confirmReset ? "Click again to confirm reset" : "Reset progress"}
          </button>

          <button
            type="button"
            onClick={handleVinylClick}
            aria-label="A small vinyl record"
            className="focus-ring rounded-full p-1.5 text-cream/40 transition-colors hover:text-cream/70"
          >
            <motion.span
              className="block"
              animate={vinylSpinning ? { rotate: 360 } : { rotate: 0 }}
              transition={
                vinylSpinning
                  ? { repeat: Infinity, duration: 2.4, ease: "linear" }
                  : { duration: 0.3 }
              }
            >
              <Disc3 size={16} />
            </motion.span>
          </button>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="max-w-xs text-cream/20"
        >
          {state.missionAccepted
            ? "Mission on record. No pressure. Okay, a little pressure."
            : "Peach OS v38.07 — nothing here is a test."}
        </motion.p>

        <button
          type="button"
          onClick={handleDoNotPress}
          className="focus-ring rounded px-2 py-1 text-[10px] tracking-wide text-cream/10 transition-colors hover:text-cream/40"
        >
          Definitely Do Not Press
        </button>
      </footer>
    </div>
  );
}
