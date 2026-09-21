"use client";

import { useState } from "react";
import { MagicTransform } from "@/components/magic-transform/magic-transform";
import { Sparkles, Play, Pause } from "lucide-react";

export function ProjectsMagicTransformSection() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="mb-14 sm:mb-18 w-full">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-foreground/10 bg-foreground/5 px-3 py-1 text-xs font-medium text-foreground/80 mb-2">
            <Sparkles className="h-3.5 w-3.5 text-purple-500" />
            <span>Interactive Tech Pipeline</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-foreground">
            Magic Transform: From Architecture to Stack
          </h3>
          <p className="text-sm text-foreground/60 max-w-xl mt-1">
            Watch each project flow into the transformation pipeline and burst into the production languages, frameworks, and infrastructure used to build it.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsPaused((p) => !p)}
          className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl border border-foreground/10 bg-background px-3.5 py-1.5 text-xs font-medium text-foreground shadow-xs hover:bg-foreground/5 transition-colors cursor-pointer"
        >
          {isPaused ? (
            <>
              <Play className="h-3.5 w-3.5 text-emerald-500" />
              <span>Resume Stream</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5 text-amber-500" />
              <span>Pause Stream</span>
            </>
          )}
        </button>
      </div>

      <MagicTransform
        height={480}
        documentWidth={230}
        documentHeight={310}
        documentGap={48}
        axisColor="#8B5CF6"
        paused={isPaused}
        className="border border-foreground/10 shadow-lg"
      />
    </div>
  );
}
