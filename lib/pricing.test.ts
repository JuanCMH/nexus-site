import { describe, expect, test } from "bun:test";
import { annualTotals, formatUsd, PRICED_PLANS } from "@/lib/pricing";

describe("las cifras aprobadas", () => {
  test("total del año y ahorro", () => {
    expect(PRICED_PLANS.map(annualTotals)).toEqual([
      { total: 384, savings: 84 },
      { total: 1284, savings: 264 },
      { total: 2784, savings: 564 },
    ]);
  });

  test("correos vinculados: Independiente 2; los demás, uno por usuario incluido más 2", () => {
    expect(PRICED_PLANS.map((plan) => plan.mailboxes)).toEqual([2, 7, 17]);
  });
});

describe("comerciales y portales (dueño, 2026-11-26)", () => {
  test("Independiente admite 1 usuario adicional, a USD 19", () => {
    const [independiente] = PRICED_PLANS;
    expect(independiente.maxUsers).toBe(2);
    expect(independiente.extraUser).toEqual({ monthly: 19, annual: 16 });
  });

  test("comerciales: 0, 3 hasta 5 y 10 hasta 15, a USD 5 cada adicional", () => {
    expect(PRICED_PLANS.map((plan) => plan.commercials)).toEqual([
      { included: 0, max: 0, extra: null },
      { included: 3, max: 5, extra: 5 },
      { included: 10, max: 15, extra: 5 },
    ]);
  });

  test("portales de aseguradoras: 1, 8 más USD 10 cada adicional, y todos", () => {
    expect(PRICED_PLANS.map((plan) => plan.insurerPortals)).toEqual([
      { included: 1, extra: null },
      { included: 8, extra: 10 },
      { included: "all", extra: null },
    ]);
  });
});

describe("formatUsd", () => {
  test("punto de miles también con cuatro dígitos, y coma decimal", () => {
    expect(formatUsd(1284)).toBe("USD 1.284");
    expect(formatUsd(39)).toBe("USD 39");
    expect(formatUsd(25.8)).toBe("USD 25,80");
  });
});

describe("lo que la página destaca", () => {
  test("un solo plan recomendado: Agencia", () => {
    expect(
      PRICED_PLANS.filter((plan) => plan.recommended).map((plan) => plan.id),
    ).toEqual(["agencia"]);
  });

  test("el plan de Claude recomendado para cada plan", () => {
    expect(PRICED_PLANS.map((plan) => plan.claudePlan)).toEqual([
      "Pro",
      "Max 5x",
      "Max 20x",
    ]);
  });
});
