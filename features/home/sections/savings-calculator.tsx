"use client";

import { useState } from "react";
import Link from "next/link";
import { calculateSavings, type CalculatorInput } from "../calculator";
import {
  AGENT_PRICE_USD,
  CALCULATOR_DEFAULTS,
  CALCULATOR_RANGES,
  calculatorCopy as copy,
} from "../content";
import { SectionHeading } from "./section-heading";

const fmt = (value: number) => Math.round(value).toLocaleString("en-US");

type Field = keyof CalculatorInput;
const fields: {
  key: Field;
  label: string;
  hint?: string;
  display(value: number): string;
}[] = [
  { key: "staff", label: copy.staff, display: (v) => String(v) },
  {
    key: "cost",
    label: copy.cost,
    hint: copy.costHint,
    display: (v) => `$${fmt(v)}`,
  },
  {
    key: "auto",
    label: copy.auto,
    hint: copy.autoHint,
    display: (v) => `${v}%`,
  },
  {
    key: "leave",
    label: copy.leave,
    hint: copy.leaveHint,
    display: (v) => String(v),
  },
  { key: "train", label: copy.train, display: (v) => `$${fmt(v)}` },
];

export function SavingsCalculator({ enquiryHref }: { enquiryHref: string }) {
  const [input, setInput] = useState<CalculatorInput>(CALCULATOR_DEFAULTS);
  const result = calculateSavings(input);
  const summary = [
    `${copy.nowLabel}: $${fmt(result.now)}.`,
    `${copy.newLabel}: $${fmt(result.next)}.`,
    result.saves ? `${copy.saveLabel}: $${fmt(result.yearly)}.` : copy.noSave,
  ].join(" ");
  return (
    <section
      id="contact"
      aria-labelledby="calculator-title"
      className="relative bg-[var(--home-sf)] pt-24 pb-28"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeading
          id="calculator-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
        >
          <p>{copy.body}</p>
        </SectionHeading>
        <div className="mt-10 grid overflow-hidden rounded-3xl border border-[rgba(0,194,255,0.3)] bg-[var(--home-bg)] lg:grid-cols-2">
          <div className="space-y-7 p-5 sm:p-8">
            {fields.map((field) => {
              const range = CALCULATOR_RANGES[field.key];
              const value = input[field.key];
              const id = `calc-${field.key}`;
              return (
                <div key={field.key}>
                  <div className="flex items-start justify-between gap-4">
                    <label htmlFor={id} className="text-sm font-semibold">
                      {field.label}
                    </label>
                    <output
                      htmlFor={id}
                      aria-live="off"
                      className="text-lg font-bold text-[var(--home-bl)]"
                    >
                      {field.display(value)}
                    </output>
                  </div>
                  {field.hint ? (
                    <p
                      id={`${id}-hint`}
                      className="mt-1 text-xs text-[var(--home-mu)]"
                    >
                      {field.hint}
                    </p>
                  ) : null}
                  <input
                    id={id}
                    type="range"
                    min={range.min}
                    max={range.max}
                    step={range.step}
                    value={value}
                    aria-valuetext={field.display(value)}
                    aria-describedby={field.hint ? `${id}-hint` : undefined}
                    onChange={(event) =>
                      setInput((current) => ({
                        ...current,
                        [field.key]: Number(event.target.value),
                      }))
                    }
                    className="home-range mt-3 h-11 w-full cursor-pointer"
                  />
                </div>
              );
            })}
          </div>

          <div className="space-y-4 border-t border-[var(--home-ln)] p-5 sm:p-8 lg:border-t-0 lg:border-l">
            <p aria-live="polite" className="sr-only">
              {summary}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--home-ln)] bg-[var(--home-sf)] p-4">
                <p className="text-xs font-semibold tracking-wide text-[var(--home-mu)]">
                  {copy.nowLabel}
                </p>
                <p data-testid="calc-now" className="mt-2 text-3xl font-bold">
                  ${fmt(result.now)}
                </p>
                <p className="text-xs text-[var(--home-mu)]">{copy.nowSub}</p>
              </div>
              <div className="rounded-2xl border border-[var(--home-ln)] bg-[var(--home-sf)] p-4">
                <p className="text-xs font-semibold tracking-wide text-[var(--home-mu)]">
                  {copy.newLabel}
                </p>
                <p className="mt-2 text-3xl font-bold text-[var(--home-cy)]">
                  ${fmt(result.next)}
                </p>
                <p className="text-xs text-[var(--home-mu)]">{copy.newSub}</p>
              </div>
            </div>
            <div aria-hidden="true" className="space-y-2 text-xs">
              <p className="flex justify-between font-semibold">
                <span>{copy.barNow}</span>
                <span>${fmt(result.now)}</span>
              </p>
              <div className="h-2.5 rounded-full bg-[#B4C3DC]" />
              <p className="flex justify-between font-semibold">
                <span>{copy.barNew}</span>
                <span>${fmt(result.next)}</span>
              </p>
              <div className="h-2.5 rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#0D6EFD]"
                  style={{ width: `${result.barPct.toFixed(1)}%` }}
                />
              </div>
            </div>
            {result.saves ? (
              <div className="rounded-2xl bg-[var(--home-amber)] p-5 text-[#0A1D3B]">
                <p className="text-xs font-bold tracking-wide">
                  {copy.saveLabel}
                </p>
                <p className="mt-1 text-4xl font-bold sm:text-5xl">
                  ${fmt(result.yearly)}
                </p>
                <p className="mt-2 text-sm">
                  That&apos;s about {result.pct}% less, including $
                  {fmt(result.trainSave)} in hiring and training you skip.
                </p>
              </div>
            ) : (
              <p className="rounded-2xl border border-[var(--home-amber)] p-5 text-sm">
                {copy.noSave}
              </p>
            )}
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--home-ln)] p-4">
                <p className="text-2xl font-bold text-[var(--home-cy)]">
                  {fmt(result.hours)} hrs
                </p>
                <p className="text-xs text-[var(--home-mu)]">{copy.hoursSub}</p>
              </div>
              <div className="rounded-2xl border border-[var(--home-ln)] p-4">
                <p className="text-2xl font-bold text-[var(--home-cy)]">
                  {copy.allDay}
                </p>
                <p className="text-xs text-[var(--home-mu)]">
                  {copy.allDaySub}
                </p>
              </div>
            </div>
            <Link
              href={enquiryHref}
              className="flex min-h-12 items-center justify-center rounded-full bg-[var(--home-cy)] px-6 text-sm font-bold text-[#0A1D3B] transition-transform hover:-translate-y-0.5"
            >
              {copy.cta}
            </Link>
            <p className="text-xs text-[var(--home-mu)]">
              Estimates only, based on a starting price of $
              {fmt(AGENT_PRICE_USD)} per AI agent per month with Wavemaker
              oversight. Your real numbers depend on your tasks and setup.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
