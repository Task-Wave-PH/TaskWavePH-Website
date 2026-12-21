"use client";

import { cn } from "@/lib/utils";
import { rooms, waveOffice } from "../content";
import { useTeamSelection } from "../team-selection";
import { SectionHeading, WaveDivider } from "./section-heading";

/**
 * Static WaveOffice floor view. PR 2 layers the 3D office on top and keeps this
 * view as the no-WebGL and reduced-motion fallback.
 */
export function WaveOffice() {
  return (
    <section
      id="waveoffice"
      aria-labelledby="waveoffice-title"
      className="relative pt-24 pb-32"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeading
          id="waveoffice-title"
          eyebrow={waveOffice.eyebrow}
          title={waveOffice.title}
        >
          <p>{waveOffice.body}</p>
        </SectionHeading>
        <div className="mt-10 rounded-3xl border border-[var(--home-ln)] bg-[#0B1730] p-4 sm:p-6">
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
          <OfficeFloor />
        </div>
      </div>
      <WaveDivider />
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
