"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";
import { rooms, waveOffice } from "../content";
import { useTeamSelection } from "../team-selection";
import { SectionHeading, WaveDivider } from "./section-heading";

const WaveOffice3D = dynamic(() => import("../waveoffice/wave-office-3d"), {
  ssr: false,
  // Reserve the canvas height while three.js downloads.
  loading: () => (
    <div
      aria-hidden="true"
      data-testid="office-loading"
      className="mt-5 h-[420px] rounded-2xl bg-[#0B1730] sm:h-[560px]"
    />
  ),
});

function supportsWebGL() {
  try {
    const probe = document.createElement("canvas");
    const context = probe.getContext("webgl2") ?? probe.getContext("webgl");
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!context;
  } catch {
    return false;
  }
}

/**
 * Loads the 3D office once the section nears the viewport. The static floor view
 * is the server render and the fallback for reduced motion or missing WebGL.
 */
function useOfficeMode() {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"floor" | "3d">("floor");
  useEffect(() => {
    const node = ref.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!node || typeof IntersectionObserver === "undefined") return;
    let observer: IntersectionObserver | undefined;
    const evaluate = () => {
      observer?.disconnect();
      if (motion.matches || !supportsWebGL()) {
        setMode("floor");
        return;
      }
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer?.disconnect();
          setMode("3d");
        },
        { rootMargin: "600px 0px" },
      );
      observer.observe(node);
    };
    evaluate();
    motion.addEventListener("change", evaluate);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", evaluate);
    };
  }, []);
  return { ref, mode, fallBack: () => setMode("floor") };
}

export function WaveOffice({ page = false }: { page?: boolean }) {
  const { ref, mode, fallBack } = useOfficeMode();
  return (
    <section
      id="waveoffice"
      aria-labelledby="waveoffice-title"
      className={cn("relative pb-44", page ? "pt-12 lg:pt-20" : "pt-24")}
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeading
          page={page}
          id="waveoffice-title"
          eyebrow={waveOffice.eyebrow}
          title={waveOffice.title}
        >
          <p>{waveOffice.body}</p>
        </SectionHeading>
        <div
          ref={ref}
          className="mt-10 rounded-3xl border border-[var(--home-ln)] bg-[#0B1730] p-4 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 text-xs font-semibold">
              <span
                aria-hidden="true"
                className="home-pulse size-2 rounded-full bg-[var(--home-green)]"
              />
              {waveOffice.live}
            </p>
            <OfficeLegend />
          </div>
          {mode === "3d" ? (
            <WaveOffice3D onUnavailable={fallBack} />
          ) : (
            <OfficeFloor />
          )}
        </div>
      </div>
      <WaveDivider next="surface" />
    </section>
  );
}

export function OfficeLegend() {
  return (
    <ul className="flex flex-wrap gap-2 text-xs">
      <li className="flex items-center gap-2 rounded-full bg-black/40 px-3 py-1.5">
        <span
          aria-hidden="true"
          className="size-2 rounded-full bg-[var(--home-green)]"
        />
        {waveOffice.legendAgent}
      </li>
      <li className="flex items-center gap-2 rounded-full bg-black/40 px-3 py-1.5">
        <span
          aria-hidden="true"
          className="size-2 rounded-full bg-[var(--home-amber)]"
        />
        {waveOffice.legendHuman}
      </li>
    </ul>
  );
}

export function OfficeFloor() {
  const { selected, select } = useTeamSelection();
  return (
    <ul className="mt-5 grid gap-4 md:grid-cols-3">
      {rooms.map((room) => (
        <li
          key={room.name}
          className="rounded-2xl border border-dashed border-white/15 bg-[repeating-linear-gradient(45deg,rgba(255,255,255,0.02)_0_12px,transparent_12px_24px)] p-4"
        >
          <p className="flex items-center justify-between text-sm font-semibold">
            {room.name}
            <span className="text-xs font-normal text-[var(--home-mu)]">
              {room.tag}
            </span>
          </p>
          <ul className="mt-4 flex flex-wrap gap-3">
            {room.agents.map((agent) => (
              <li key={agent.id}>
                <a
                  href="#agent-detail"
                  onClick={() => select(agent.id)}
                  aria-label={`${agent.name}, ${agent.human ? "Wavemaker (human)" : "AI agent"}: show in Meet the team`}
                  className={cn(
                    "flex flex-col items-center gap-1.5 rounded-xl p-2 text-center text-[0.7rem] transition-colors hover:bg-white/[0.06]",
                    selected === agent.id && "bg-white/[0.08]",
                  )}
                >
                  <span className="relative">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -top-2 left-1/2 size-2 -translate-x-1/2 rounded-full",
                        agent.human
                          ? "bg-[var(--home-amber)]"
                          : "home-pulse bg-[var(--home-green)] shadow-[0_0_8px_#22C55E]",
                      )}
                    />
                    <span
                      aria-hidden="true"
                      className="grid size-11 place-items-center rounded-lg text-xs font-bold text-white"
                      style={{ background: agent.color }}
                    >
                      {agent.ini}
                    </span>
                  </span>
                  <span className="max-w-20 leading-tight">{agent.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
