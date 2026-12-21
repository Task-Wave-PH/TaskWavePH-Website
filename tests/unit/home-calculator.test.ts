import { describe, expect, it } from "vitest";
import { calculateSavings } from "../../features/home/calculator";
import {
  AGENT_PRICE_USD,
  CALCULATOR_DEFAULTS,
} from "../../features/home/content";

describe("calculateSavings", () => {
  it("matches the owner's proposal formula at the default inputs", () => {
    expect(AGENT_PRICE_USD).toBe(400);
    const r = calculateSavings(CALCULATOR_DEFAULTS);
    expect(r.now).toBeCloseTo(7833.33, 2);
    expect(r.next).toBeCloseTo(5133.33, 2);
    expect(r.yearly).toBeCloseTo(32400, 2);
    expect(r.hours).toBe(480);
    expect(r.pct).toBe(34);
    expect(r.trainSave).toBeCloseTo(2400, 6);
    expect(r.saves).toBe(true);
  });

  it("reports no savings, with finite figures, when agents cost more than the work", () => {
    const r = calculateSavings({
      staff: 1,
      cost: 50,
      auto: 0,
      leave: 0,
      train: 2000,
    });
    expect(r.saves).toBe(false);
    expect(Number.isFinite(r.pct)).toBe(true);
    expect(Number.isFinite(r.barPct)).toBe(true);
  });

  it("keeps the comparison bar between 4% and 100%", () => {
    expect(
      calculateSavings({
        staff: 1,
        cost: 1500,
        auto: 100,
        leave: 0,
        train: 2000,
      }).barPct,
    ).toBeGreaterThanOrEqual(4);
    expect(
      calculateSavings({ staff: 1, cost: 50, auto: 0, leave: 0, train: 2000 })
        .barPct,
    ).toBeLessThanOrEqual(100);
  });
});
