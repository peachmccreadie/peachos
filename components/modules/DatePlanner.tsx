"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Shirt, Wine, Sparkles } from "lucide-react";
import { dateIdeas, generateDatePlan, type DateIdea } from "@/lib/content";
import { useProgress } from "@/lib/useProgress";

interface GeneratedPlan {
  idea: string;
  time: string;
  dressVibe: string;
  drink: string;
  detail: string;
}

export function DatePlanner() {
  const { markModuleExplored, planDate, state } = useProgress();
  const [plans, setPlans] = useState<Record<string, GeneratedPlan>>({});

  useEffect(() => {
    markModuleExplored("date-planner");
  }, [markModuleExplored]);

  const handlePlan = (idea: DateIdea) => {
    const plan = generateDatePlan(idea);
    setPlans((p) => ({ ...p, [idea.id]: plan }));
    planDate(idea.id);
  };

  return (
    <div className="space-y-6">
      <p className="text-sm text-cream/60">
        Peach loves dates where the other person makes an effort to plan.
      </p>
      <p className="font-serif text-xl italic text-peach">
        The most attractive sentence: “I planned something for us.”
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {dateIdeas.map((idea) => {
          const plan = plans[idea.id];
          const planned = state.datesPlanned.includes(idea.id);
          return (
            <div
              key={idea.id}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-gold/15 bg-plum-deep/50 p-4"
            >
              <div>
                <h4 className="font-serif text-lg italic text-cream">{idea.title}</h4>
                <p className="mt-1 text-sm text-cream/50">{idea.blurb}</p>
              </div>

              <button
                type="button"
                onClick={() => handlePlan(idea)}
                className="focus-ring self-start rounded-full bg-plum px-4 py-2 text-xs font-medium text-cream ring-1 ring-gold/30 transition-colors hover:bg-plum/80"
              >
                {planned ? "Plan again" : "Plan this date"}
              </button>

              <AnimatePresence>
                {plan && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-1 space-y-1.5 rounded-xl bg-void/40 p-3 text-xs text-cream/70">
                      <PlanRow icon={<Clock size={13} />} text={plan.time} />
                      <PlanRow icon={<Shirt size={13} />} text={`Dress vibe: ${plan.dressVibe}`} />
                      <PlanRow icon={<Wine size={13} />} text={plan.drink} />
                      <PlanRow icon={<Sparkles size={13} />} text={`Thoughtful detail: ${plan.detail}`} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PlanRow({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-0.5 text-gold">{icon}</span>
      <span>{text}</span>
    </div>
  );
}
