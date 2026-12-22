import {
  BadgeDollarSign,
  GraduationCap,
  UserRound,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { benefits, waveEffect } from "../content";
import { SectionHeading, WaveDivider } from "./section-heading";

const benefitIcons: Record<
  (typeof benefits.items)[number]["icon"],
  LucideIcon
> = {
  money: BadgeDollarSign,
  training: GraduationCap,
  speed: Zap,
  person: UserRound,
};

export function WaveEffect() {
  return (
    <>
      <section
        aria-labelledby="wave-effect-title"
        className="relative bg-[var(--home-sf)] pt-24 pb-44"
      >
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <SectionHeading
            id="wave-effect-title"
            eyebrow={waveEffect.eyebrow}
            title={waveEffect.title}
          />
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {waveEffect.wins.map((win, index) => (
              <li
                key={win.label}
                className={
                  index === 2
                    ? "rounded-2xl border border-[var(--home-bl)] bg-[var(--home-bg)] p-6"
                    : "rounded-2xl border border-[var(--home-ln)] bg-[var(--home-bg)] p-6"
                }
              >
                <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] text-[var(--home-mu)]">
                  <span
                    className={
                      index === 2
                        ? "grid size-8 place-items-center rounded-full bg-[var(--home-cy)] text-sm text-[#0A1D3B]"
                        : "grid size-8 place-items-center rounded-full bg-primary text-sm text-white"
                    }
                  >
                    {index + 1}
                  </span>
                  {win.label}
                </p>
                <h3 className="mt-5 text-xl font-semibold">{win.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--home-mu)]">
                  {win.text}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[var(--home-ln)] p-6">
              <h3 className="font-semibold text-[var(--home-mu)]">
                {waveEffect.oldWayTitle}
              </h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[var(--home-mu)]">
                {waveEffect.oldWay.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-primary p-6 text-white">
              <h3 className="font-semibold text-white">
                {waveEffect.waveWayTitle}
              </h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm">
                {waveEffect.waveWay.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <figure className="mx-auto mt-16 max-w-3xl text-center">
            <blockquote className="text-xl font-semibold leading-snug sm:text-2xl">
              “{waveEffect.quote}”
            </blockquote>
            <figcaption className="mt-4 text-sm text-[var(--home-mu)]">
              {waveEffect.quoteBy}
            </figcaption>
          </figure>
        </div>
        <WaveDivider next="background" />
      </section>
      <section
        aria-labelledby="benefits-title"
        className="relative pt-24 pb-44"
      >
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <SectionHeading id="benefits-title" title={benefits.title} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.items.map((item) => {
              const Icon = benefitIcons[item.icon];
              return (
                <li
                  key={item.title}
                  className="rounded-2xl border border-[var(--home-ln)] bg-[var(--home-sf)] p-6"
                >
                  <Icon
                    aria-hidden="true"
                    className="size-7 text-[var(--home-bl)]"
                  />
                  <h3 className="mt-5 font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--home-mu)]">
                    {item.text}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
        <WaveDivider next="surface" />
      </section>
    </>
  );
}
