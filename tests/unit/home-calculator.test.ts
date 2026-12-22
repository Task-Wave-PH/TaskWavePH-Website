import { describe, expect, it } from "vitest";
import { calculateSavings } from "../../features/home/calculator";
import {
  AGENT_PRICE_USD,
  CALCULATOR_DEFAULTS,
  CALCULATOR_RANGES,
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

  it("reports no savings when agents cost more than the work they take over", () => {
    const r = calculateSavings({
      staff: 1,
      cost: 400,
      auto: 10,
      leave: 0,
      train: 0,
    });
    expect(r.now).toBe(400);
    expect(r.next).toBeCloseTo(760, 6);
    expect(r.saves).toBe(false);
    expect(r.barPct).toBe(100);
  });

  it("stays finite and in bounds at every slider extreme", () => {
    const ends = (key: keyof typeof CALCULATOR_RANGES) => [
      CALCULATOR_RANGES[key].min,
      CALCULATOR_RANGES[key].max,
    ];
    for (const staff of ends("staff"))
      for (const cost of ends("cost"))
        for (const auto of ends("auto"))
          for (const leave of ends("leave"))
            for (const train of ends("train")) {
              const r = calculateSavings({ staff, cost, auto, leave, train });
              expect(Object.values(r).every((v) => Number.isFinite(+v))).toBe(
                true,
              );
              expect(r.barPct).toBeGreaterThanOrEqual(4);
              expect(r.barPct).toBeLessThanOrEqual(100);
            }
  });
});
