"use client";

import { useEffect } from "react";
import { TriangleAlert } from "lucide-react";
import { AccordionItem } from "../Accordion";
import { troubleshootingSections, type TroubleshootingBlock } from "@/lib/content";
import { useProgress } from "@/lib/useProgress";

export function Troubleshooting() {
  const { markModuleExplored } = useProgress();

  useEffect(() => {
    markModuleExplored("troubleshooting");
  }, [markModuleExplored]);

  return (
    <div className="space-y-3">
      <p className="mb-3 text-sm text-cream/60">
        Common error states, and how to gently resolve them.
      </p>
      {troubleshootingSections.map((section, i) => (
        <AccordionItem key={section.id} title={section.title} defaultOpen={i === 0}>
          <div className="space-y-4">
            {section.body.map((block, idx) => (
              <Block key={idx} block={block} />
            ))}
          </div>
        </AccordionItem>
      ))}
    </div>
  );
}

function Block({ block }: { block: TroubleshootingBlock }) {
  if (block.type === "paragraph") {
    return <p className="text-sm leading-relaxed text-cream/70">{block.text}</p>;
  }
  if (block.type === "warning") {
    return (
      <div className="flex items-center gap-2 rounded-xl bg-gold/10 px-3 py-2.5 text-sm text-gold">
        <TriangleAlert size={16} className="shrink-0" />
        <span>{block.text}</span>
      </div>
    );
  }
  if (block.type === "list") {
    return (
      <div>
        <p className="mb-2 text-xs uppercase tracking-wide text-gold/70">{block.heading}</p>
        <ul className="space-y-1.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-2 text-sm text-cream/70">
              <span className="text-peach">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  // steps
  return (
    <div>
      <p className="mb-2 text-xs uppercase tracking-wide text-gold/70">{block.heading}</p>
      <ol className="space-y-1.5">
        {block.items.map((item, i) => (
          <li key={item} className="flex gap-2 text-sm text-cream/70">
            <span className="font-semibold text-sage">{i + 1}.</span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
