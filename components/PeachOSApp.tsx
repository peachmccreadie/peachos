"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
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
} from "lucide-react";
import { ProgressProvider, useProgress } from "@/lib/useProgress";
import { ParticleField } from "./ParticleField";
import { WelcomeScreen } from "./WelcomeScreen";
import { Dashboard } from "./Dashboard";
import { Panel } from "./Panel";
import { ToastStack } from "./ToastStack";
import { GlobalEasterEggs } from "./GlobalEasterEggs";
import type { ModuleId } from "@/lib/types";

import { HeartSettings } from "./modules/HeartSettings";
import { FlowerProtocol } from "./modules/FlowerProtocol";
import { DatePlanner } from "./modules/DatePlanner";
import { Favorites } from "./modules/Favorites";
import { CommunicationGuide } from "./modules/CommunicationGuide";
import { Troubleshooting } from "./modules/Troubleshooting";
import { WeeklyQuests } from "./modules/WeeklyQuests";
import { Achievements } from "./modules/Achievements";
import { FinalUnlock } from "./modules/FinalUnlock";

const MODULE_META: Record<ModuleId, { title: string; icon: React.ReactNode }> = {
  "heart-settings": { title: "Heart Settings", icon: <Heart size={22} /> },
  "flower-protocol": { title: "Flower Protocol", icon: <Flower2 size={22} /> },
  "date-planner": { title: "Date Planner", icon: <CalendarHeart size={22} /> },
  favorites: { title: "Peach's Favorites", icon: <Star size={22} /> },
  communication: { title: "Communication Guide", icon: <MessageCircle size={22} /> },
  troubleshooting: { title: "Emergency Troubleshooting", icon: <LifeBuoy size={22} /> },
  "weekly-quests": { title: "Weekly Quests", icon: <ListChecks size={22} /> },
  achievements: { title: "Achievements", icon: <Trophy size={22} /> },
  "final-unlock": { title: "Final Unlock", icon: <Sparkles size={22} /> },
};

function ModuleContent({ id, onClose }: { id: ModuleId; onClose: () => void }) {
  switch (id) {
    case "heart-settings":
      return <HeartSettings />;
    case "flower-protocol":
      return <FlowerProtocol />;
    case "date-planner":
      return <DatePlanner />;
    case "favorites":
      return <Favorites />;
    case "communication":
      return <CommunicationGuide />;
    case "troubleshooting":
      return <Troubleshooting />;
    case "weekly-quests":
      return <WeeklyQuests />;
    case "achievements":
      return <Achievements />;
    case "final-unlock":
      return <FinalUnlock onClose={onClose} />;
  }
}

function PeachOSShell() {
  const [entered, setEntered] = useState(false);
  const [activeModule, setActiveModule] = useState<ModuleId | null>(null);
  const { hydrated } = useProgress();

  const closeModule = () => setActiveModule(null);

  return (
    <>
      <ParticleField />
      <GlobalEasterEggs />

      {!entered ? (
        <WelcomeScreen key="welcome" onEnter={() => setEntered(true)} />
      ) : (
        <div key="dashboard" className="min-h-dvh">
          {hydrated && <Dashboard onOpenModule={setActiveModule} />}
        </div>
      )}

      <Panel
        open={activeModule !== null}
        title={activeModule ? MODULE_META[activeModule].title : ""}
        icon={activeModule ? MODULE_META[activeModule].icon : null}
        onClose={closeModule}
      >
        {activeModule && <ModuleContent id={activeModule} onClose={closeModule} />}
      </Panel>

      <ToastStack />
    </>
  );
}

export function PeachOSApp() {
  return (
    <MotionConfig reducedMotion="user">
      <ProgressProvider>
        <PeachOSShell />
      </ProgressProvider>
    </MotionConfig>
  );
}
