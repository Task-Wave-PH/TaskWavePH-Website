import { AGENT_PRICE_USD } from "./content";

export type CalculatorInput = {
  staff: number;
  cost: number;
  /** Repetitive share as a percentage, 0–100. */
  auto: number;
  leave: number;
  train: number;
};

export type CalculatorResult = {
  now: number;
  next: number;
  save: number;
  yearly: number;
  pct: number;
  trainSave: number;
  hours: number;
  saves: boolean;
  barPct: number;
};

/** The owner's proposal formula; values are monthly USD unless named otherwise. */
export function calculateSavings(
  { staff, cost, auto, leave, train }: CalculatorInput,
  agentPrice = AGENT_PRICE_USD,
): CalculatorResult {
  const a = auto / 100;
  const now = staff * cost + (leave * train) / 12;
  const next =
    staff * cost * (1 - a) +
    staff * agentPrice +
    (leave * train * (1 - a)) / 12;
  const save = now - next;
  const ratio = now > 0 ? next / now : 1;
  return {
    now,
    next,
    save,
    yearly: save * 12,
    pct: now > 0 ? Math.round((save / now) * 100) : 0,
    trainSave: leave * train * a,
    hours: staff * 160 * a,
    saves: save > 0,
    barPct: Math.max(4, Math.min(100, ratio * 100)),
  };
}
