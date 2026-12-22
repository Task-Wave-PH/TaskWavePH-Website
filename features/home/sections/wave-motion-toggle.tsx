"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

/** Pauses the section waves (WCAG 2.2.2); globals.css reads the pressed state. */
export function WaveMotionToggle() {
  const [paused, setPaused] = useState(false);
  const Icon = paused ? Play : Pause;
  const label = paused ? "Play moving waves" : "Pause moving waves";
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      data-waves-paused={paused}
      onClick={() => setPaused((value) => !value)}
      className="absolute right-4 bottom-4 z-10 grid size-11 place-items-center rounded-full border border-[var(--home-ln)] bg-[var(--home-sf2)] text-[var(--home-tx)] transition-colors hover:border-[var(--home-cy)] motion-reduce:hidden"
    >
      <Icon aria-hidden="true" className="size-4" />
    </button>
  );
}
