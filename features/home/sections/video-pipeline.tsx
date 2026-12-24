"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { videoEngine, videoSteps, type RowTone } from "../content";

const STEP_MS = 3200;
const toneClass: Record<RowTone, string> = {
  good: "bg-[rgba(34,197,94,0.16)] text-[#4ADE80]",
  hot: "bg-[rgba(255,178,62,0.18)] text-[#FFD08A]",
  mid: "bg-[rgba(0,194,255,0.14)] text-[#8BE3FF]",
  low: "bg-white/10 text-[#B4C3DC]",
};
const thumbColors = [
  "#F7941D",
  "#16346A",
  "#FAB400",
  "#0D6EFD",
  "#2B4F86",
  "#00C2FF",
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

export function VideoPipeline({
  titleAs: StepTitle = "h3",
}: {
  titleAs?: "h2" | "h3";
}) {
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = root.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const running = auto && visible && !reduced;
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(
      () => setStep((current) => (current + 1) % videoSteps.length),
      STEP_MS,
    );
    return () => window.clearInterval(timer);
  }, [running]);

  const current = videoSteps[step];
  const [toolName, toolDetail] = current.tool.split(" · ");

  return (
    <div
      ref={root}
      className={cn(
        "mt-10 grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.25fr)_auto]",
        (!visible || !auto) && "home-paused",
      )}
    >
      <div>
        <ol className="space-y-2">
          {videoSteps.map((item, index) => {
            const state =
              index === step ? "on" : index < step ? "done" : "todo";
            return (
              <li key={item.title}>
                <button
                  type="button"
                  aria-pressed={index === step}
                  onClick={() => {
                    setStep(index);
                    setAuto(false);
                  }}
                  className={cn(
                    "flex min-h-14 w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-white transition-[background-color,border-color,transform] duration-200",
                    state === "on"
                      ? "border-[#0D6EFD] bg-[#0D6EFD] lg:translate-x-1.5"
                      : "border-white/12 bg-white/[0.04] hover:border-[var(--home-cy)]",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-[30px] flex-none place-items-center rounded-full text-[0.8rem] font-bold",
                      state === "on" && "bg-[var(--home-amber)] text-[#0A1D3B]",
                      state === "done" &&
                        "bg-[var(--home-green)] text-[#0A1D3B]",
                      state === "todo" && "bg-white/15",
                    )}
                  >
                    {index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">
                      {item.title}
                    </span>
                    <span
                      className={cn(
                        "block text-xs",
                        state === "on" ? "text-white" : "text-white/70",
                      )}
                    >
                      {item.tool.split(" · ")[0]}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1 w-11 flex-none overflow-hidden rounded bg-white/15"
                  >
                    {state === "done" ? (
                      <span className="block h-full w-full bg-[var(--home-amber)]" />
                    ) : state === "on" ? (
                      <span
                        key={`${step}-${running}`}
                        className={cn(
                          "block h-full bg-[var(--home-amber)]",
                          running ? "home-fill" : "w-full",
                        )}
                      />
                    ) : null}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <button
          type="button"
          onClick={() => setAuto((value) => !value)}
          className="mt-3 min-h-12 w-full rounded-xl border border-white/20 text-sm font-semibold text-white hover:border-[var(--home-cy)] motion-reduce:hidden"
        >
          {auto ? videoEngine.pause : videoEngine.play}
        </button>
      </div>

      <div
        aria-live={running ? "off" : "polite"}
        className="rounded-2xl border border-white/12 bg-[var(--home-bg)] p-5 sm:p-6"
      >
        <p className="flex items-center gap-2 text-sm font-semibold">
          <span
            aria-hidden="true"
            className="home-pulse size-2 rounded-full bg-[var(--home-green)]"
          />
          {videoEngine.agentLabel} · Step {step + 1} of {videoSteps.length}
        </p>
        <p className="mt-2 text-xs text-[var(--home-cy)]">
          {toolName}
          {toolDetail ? ` · ${toolDetail}` : ""}
        </p>
        <StepTitle className="mt-3 text-2xl font-bold">
          {current.title}
        </StepTitle>
        <p className="mt-2 text-sm leading-relaxed text-[var(--home-mu)]">
          {current.text}
        </p>
        <ul key={step} className="mt-4 space-y-2">
          {current.rows.map((row, index) => (
            <li
              key={row.label}
              className="home-in flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-sm"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <span>{row.label}</span>
              <span
                className={cn(
                  "shrink-0 rounded-md px-2 py-1 text-[0.7rem] font-semibold",
                  toneClass[row.tone],
                )}
              >
                {row.tag}
              </span>
            </li>
          ))}
        </ul>
        {current.showsVersions ? (
          <div
            aria-hidden="true"
            className="mt-4 grid grid-cols-8 gap-1.5 sm:grid-cols-16"
          >
            {Array.from({ length: 64 }, (_, index) => (
              <span
                key={index}
                className="home-in aspect-[9/16] rounded-sm"
                style={{
                  background: thumbColors[(index * 7) % thumbColors.length],
                  animationDelay: `${(index * 0.02).toFixed(2)}s`,
                }}
              />
            ))}
          </div>
        ) : null}
      </div>

      <PhoneDemo />
    </div>
  );
}

function PhoneDemo() {
  const phone = videoEngine.phone;
  return (
    <figure className="mx-auto flex flex-col items-center lg:mx-0">
      <div
        role="img"
        aria-label={videoEngine.phoneLabel}
        className="relative h-[540px] w-[270px] overflow-hidden rounded-[38px] border-[9px] border-[#13294D] bg-[#0A1D3B] shadow-[0_40px_90px_rgba(0,0,0,0.45),0_0_0_2px_#2B4F86]"
      >
        <div className="home-scene absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 270 120"
            className="w-full"
            fill="none"
          >
            <path
              d="M0 60Q22 10 45 60T90 60T135 60T180 60T225 60T270 60"
              stroke="#F7941D"
              strokeWidth="3"
            />
            <path
              d="M0 60Q22 100 45 60T90 60T135 60T180 60T225 60T270 60"
              stroke="#FAB400"
              strokeWidth="2"
            />
          </svg>
          <p className="text-3xl font-bold leading-tight text-white">
            {phone.hookWords.join(" ")}
          </p>
          <p className="text-sm font-semibold text-[#FFD08A]">
            {phone.hookSub}
          </p>
        </div>
        <div
          className="home-scene absolute inset-0 flex flex-col items-center justify-center gap-6 px-6 text-center"
          style={{ animationDelay: "4s" }}
        >
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 9 }, (_, index) => (
              <span
                key={index}
                className="flex items-center gap-1 rounded-md bg-[#16346A] p-1.5"
              >
                <span className="home-spin size-4 rounded-full border-[3px] border-dotted border-[#8FB3E8]" />
                <span className="home-pulse size-1.5 rounded-full bg-[#F7941D]" />
              </span>
            ))}
          </div>
          <p className="text-2xl font-bold text-white">
            {phone.hostedWords.join(" ")}
          </p>
        </div>
        <div
          className="home-scene absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center"
          style={{ animationDelay: "8s" }}
        >
          {phone.benefits.map((benefit) => (
            <p
              key={benefit}
              className="rounded-full bg-[#F7941D] px-4 py-2 text-lg font-bold text-[#0A1D3B]"
            >
              {benefit}
            </p>
          ))}
        </div>
        <div
          className="home-scene absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center"
          style={{ animationDelay: "12s" }}
        >
          <p className="grid size-14 place-items-center rounded-full bg-[#F7941D] text-2xl font-bold text-[#0A1D3B]">
            {phone.brandMark}
          </p>
          <p className="text-2xl font-bold tracking-wide text-white">
            {phone.brandTop}
            <span className="text-[#F7941D]">{phone.brandBottom}</span>
          </p>
          <p className="text-sm text-white/80">{phone.site}</p>
        </div>
        {/* Sponsorship stays disclosed in every scene and under reduced motion. */}
        <p className="absolute inset-x-0 bottom-12 text-center text-[0.7rem] text-white/80">
          {phone.disclosure}
        </p>
        <div className="absolute inset-x-4 top-3 h-1 rounded bg-white/15">
          <div className="home-progress h-full rounded bg-[#F7941D]" />
        </div>
        <p className="absolute top-7 left-3 rounded-full bg-black/60 px-2.5 py-1 text-[0.6rem] font-bold tracking-wide text-white">
          {videoEngine.demoBadge}
        </p>
        <div
          aria-hidden="true"
          className="absolute inset-x-4 bottom-4 flex h-6 items-end gap-0.5"
        >
          {Array.from({ length: 24 }, (_, index) => (
            <span
              key={index}
              className="home-bar flex-1 rounded-sm bg-[var(--home-amber)]"
              style={{
                animationDelay: `${((index * 0.11) % 0.7).toFixed(2)}s`,
              }}
            />
          ))}
        </div>
      </div>
      <figcaption className="mt-3 max-w-[270px] text-center text-xs text-[var(--home-mu)]">
        {videoEngine.caption[0]}
        <br />
        {videoEngine.caption[1]}
      </figcaption>
    </figure>
  );
}
