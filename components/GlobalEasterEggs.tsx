"use client";

import { useEffect, useRef, useState } from "react";
import { Confetti } from "./Confetti";
import { useProgress } from "@/lib/useProgress";

const PHRASE = "i miss you";

/**
 * Invisible, app-wide listener: typing "I miss you" anywhere on the page
 * triggers a soft peach-colored confetti burst. No inputs required.
 */
export function GlobalEasterEggs() {
  const { bumpEasterEgg, notify } = useProgress();
  const [burstKey, setBurstKey] = useState(0);
  const buffer = useRef("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key.length !== 1) return;
      buffer.current = (buffer.current + e.key.toLowerCase()).slice(-PHRASE.length);
      if (buffer.current === PHRASE) {
        setBurstKey((k) => k + 1);
        bumpEasterEgg("missedYouTriggered", true);
        notify("Aw. Confetti, because someone means it.");
        buffer.current = "";
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <Confetti burstKey={burstKey} />;
}
