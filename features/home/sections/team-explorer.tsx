"use client";

import { useRef } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { rooms, team } from "../content";
import { useTeamSelection } from "../team-selection";
import { SectionHeading, WaveDivider } from "./section-heading";

const agents = rooms.flatMap((room) =>
  room.agents.map((agent) => ({ ...agent, room: room.name })),
);

export function TeamExplorer() {
  const { selected, select } = useTeamSelection();
  const agent = agents.find((item) => item.id === selected) ?? agents[0];
  const panel = useRef<HTMLDivElement>(null);
  const choose = (id: string) => {
    select(id);
    // Below the two-column layout the details sit after every room; bring them into view.
    if (!window.matchMedia("(max-width: 1023px)").matches) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    requestAnimationFrame(() =>
      panel.current?.scrollIntoView({
        block: "nearest",
        behavior: reduced ? "auto" : "smooth",
      }),
    );
  };
  return (
    <section
      id="office"
      aria-labelledby="office-title"
      className="relative bg-[var(--home-sf)] pt-24 pb-44"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeading
          id="office-title"
          eyebrow={team.eyebrow}
          title={team.title}
        >
          <p>{team.body}</p>
        </SectionHeading>
        <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0">
            <div className="grid gap-4 md:grid-cols-3">
              {rooms.map((room) => (
                <div
                  key={room.name}
                  role="group"
                  aria-label={room.name}
                  className="rounded-2xl border border-[var(--home-ln)] bg-[var(--home-bg)] p-4"
                >
                  <p className="flex items-center justify-between text-sm font-semibold">
                    {room.name}
                    <span className="text-xs font-normal text-[var(--home-mu)]">
                      {room.tag}
                    </span>
                  </p>
                  <ul className="mt-3 space-y-2">
                    {room.agents.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          aria-pressed={item.id === agent.id}
                          onClick={() => choose(item.id)}
                          className={cn(
                            "flex min-h-14 w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-[background-color,border-color,transform] duration-200 hover:translate-x-1 hover:border-[var(--home-bl)]",
                            item.id === agent.id
                              ? "border-[var(--home-bl)] bg-[var(--home-sf2)]"
                              : "border-[var(--home-ln)]",
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className="grid size-9 flex-none place-items-center rounded-lg text-xs font-bold text-white"
                            style={{ background: item.color }}
                          >
                            {item.ini}
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold">
                              {item.name}
                            </span>
                            <span className="block text-xs text-[var(--home-mu)]">
                              {item.role}
                            </span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-[var(--home-ln)] p-4 text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold">{team.extrasLabel}</span>
                {team.extras.map((extra) => (
                  <span
                    key={extra}
                    className="rounded-full bg-[var(--home-sf2)] px-3 py-1 text-xs"
                  >
                    {extra}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-xs text-[var(--home-mu)]">
                {team.extrasNote}
              </p>
            </div>
          </div>

          <div
            id="agent-detail"
            ref={panel}
            aria-live="polite"
            className="h-fit scroll-mt-24 rounded-2xl border border-[var(--home-bl)] bg-[var(--home-bg)] p-5"
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="grid size-12 flex-none place-items-center rounded-xl text-sm font-bold text-white"
                style={{ background: agent.color }}
              >
                {agent.ini}
              </span>
              <div>
                <h3 className="text-lg font-semibold">{agent.name}</h3>
                <p className="text-xs text-[var(--home-mu)]">
                  {agent.role} · {agent.room}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--home-mu)]">
              {agent.about}
            </p>
            <div className="mt-4 rounded-xl bg-[var(--home-sf2)] p-3 text-sm">
              <p className="flex items-center gap-2 text-xs font-semibold">
                <span
                  aria-hidden="true"
                  className="home-pulse size-2 rounded-full bg-[var(--home-green)]"
                />
                {team.nowLabel}
              </p>
              <p className="mt-1">{agent.now}</p>
            </div>
            <p className="mt-4 text-xs font-semibold tracking-[0.14em] text-[var(--home-mu)]">
              {team.doneLabel}
            </p>
            <ul className="mt-2 space-y-2 text-sm">
              {agent.done.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 size-4 flex-none text-[var(--home-green)]"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-xl border border-[var(--home-amber)] p-3 text-sm">
              <span className="font-semibold text-[var(--home-amber)]">
                {team.needsLabel}
              </span>{" "}
              {agent.needs}
            </p>
          </div>
        </div>
      </div>
      <WaveDivider next="background" />
    </section>
  );
}
