export const BUDGET_RANGES = {
  LESS_THAN_40K: { min: 0, max: 40000, label: "Moins de 40k€" },
  FROM_40K_TO_100K: { min: 40000, max: 100000, label: "De 40k€ à 100k€" },
  FROM_100K_TO_1M: { min: 100000, max: 1000000, label: "De 100k€ à 1M€" },
  FROM_1M_TO_10M: { min: 1000000, max: 10000000, label: "De 1M€ à 10M€" },
  MORE_THAN_10M: { min: 10000000, max: Infinity, label: "Plus de 10M€" },
} as const;

export type BudgetRangeKey = keyof typeof BUDGET_RANGES;
