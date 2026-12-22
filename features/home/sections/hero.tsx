import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { hero, heroFeed, pillars } from "../content";
import { WaveDivider } from "./section-heading";
import { WaveMotionToggle } from "./wave-motion-toggle";

export function Hero({ enquiryHref }: { enquiryHref: string }) {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pb-40"
    >
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 pt-12 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pt-20">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[var(--home-cy)]">
            {hero.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="mt-5 text-[2.6rem] font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.1rem]"
          >
            {hero.titleLines[0]}
            <br />
            <span className="text-[var(--home-cy)]">{hero.titleLines[1]}</span>
          </h1>
          <p className="mt-6 max-w-lg leading-relaxed text-[var(--home-mu)]">
            {hero.body}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#waveoffice"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              {hero.primaryCta}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            <Link
              href={enquiryHref}
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[var(--home-ln)] bg-[var(--home-sf)] px-6 text-sm font-semibold text-[var(--home-tx)] transition-transform hover:-translate-y-0.5"
            >
              {hero.secondaryCta}
            </Link>
          </div>
          <p className="mt-5 text-sm text-[var(--home-mu)]">{hero.note}</p>
        </div>

        <div className="relative">
          <span className="home-float absolute -top-4 left-2 z-10 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
            {hero.chips[0]}
          </span>
          <div className="rounded-2xl border border-[var(--home-ln)] bg-[var(--home-sf)] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold">{hero.liveTitle}</p>
              <p className="flex items-center gap-2 text-xs text-[var(--home-mu)]">
                <span
                  aria-hidden="true"
                  className="home-pulse size-2 rounded-full bg-[var(--home-green)]"
                />
                {hero.liveStatus}
              </p>
            </div>
            <ul className="mt-4 divide-y divide-[var(--home-ln)]">
              {heroFeed.map((item) => (
                <li key={item.name} className="flex items-center gap-3 py-3">
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-md text-[0.65rem] font-bold text-white"
                    style={{ background: item.color }}
                  >
                    {item.ini}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">
                      {item.name}
                    </span>
                    <span className="block text-xs text-[var(--home-mu)]">
                      {item.task}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[rgba(34,197,94,0.16)] px-2 py-1 text-[0.7rem] font-semibold text-[#4ADE80]">
                    <Check aria-hidden="true" className="size-3" />
                    Done
                  </span>
                </li>
              ))}
              <li className="flex items-center gap-3 py-3">
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-md bg-[var(--home-amber)] text-[0.6rem] font-bold text-[#0A1D3B]"
                >
                  YOU
                </span>
                <p className="text-xs">
                  <span className="font-semibold">{hero.decisionLabel}</span>{" "}
                  {hero.decision}
                </p>
              </li>
            </ul>
          </div>
          <span className="home-float-slow absolute -top-4 right-2 rounded-lg border border-[var(--home-ln)] bg-[var(--home-sf2)] px-3 py-1.5 text-xs font-semibold shadow-lg">
            {hero.chips[1]}
          </span>
          <span className="home-float absolute -bottom-4 left-8 rounded-lg border border-[var(--home-ln)] bg-[var(--home-sf2)] px-3 py-1.5 text-xs font-semibold shadow-lg">
            {hero.chips[2]}
          </span>
        </div>
      </div>
      <ol className="mx-auto mt-16 grid max-w-[1180px] gap-4 border-t border-[var(--home-ln)] px-5 pt-6 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        {pillars.map((pillar, index) => (
          <li key={pillar} className="flex items-baseline gap-3 text-sm">
            <span className="font-bold text-[var(--home-cy)]">
              {String(index + 1).padStart(2, "0")}
            </span>
            {pillar}
          </li>
        ))}
      </ol>
      <WaveDivider next="surface" />
      <WaveMotionToggle />
    </section>
  );
}
