import { strapiJsonToStringArray } from "@/src/lib/strapi/helpers/strapiArrayUtils";
import { RetourExperienceListData } from "@/src/lib/strapi/types/api/retour-experience";
import { BUDGET_RANGES, BudgetRangeKey } from "@/src/helpers/budget-ranges";

export const REX_FILTER_NAMES = {
  espace: "espaceFilter",
  region: "regionFilter",
  temporalite: "temporaliteFilter",
  budget: "budgetFilter",
} as const;

export type RetourExperienceSearchParams = Partial<
  Record<(typeof REX_FILTER_NAMES)[keyof typeof REX_FILTER_NAMES], string | undefined>
>;

const splitParam = (param?: string) => (param ? param.split(",").filter(Boolean) : []);

const isBudgetKey = (key: string): key is BudgetRangeKey => key in BUDGET_RANGES;

export const filterRetoursExperiences = (
  retoursExperiences: RetourExperienceListData[],
  searchParams: RetourExperienceSearchParams,
) => {
  const espaces = splitParam(searchParams.espaceFilter);
  const regions = splitParam(searchParams.regionFilter);
  const temporalites = splitParam(searchParams.temporaliteFilter);
  const budgets = splitParam(searchParams.budgetFilter).filter(isBudgetKey);

  return retoursExperiences.filter(
    (rex) =>
      (espaces.length === 0 || espaces.some((espace) => strapiJsonToStringArray(rex.types_espaces).includes(espace))) &&
      (regions.length === 0 || (!!rex.region?.code && regions.includes(rex.region.code))) &&
      (temporalites.length === 0 || (!!rex.temporalite && temporalites.includes(rex.temporalite))) &&
      (budgets.length === 0 ||
        budgets.some((budgetKey) => {
          const { min, max } = BUDGET_RANGES[budgetKey];
          return rex.cout_euro != null && rex.cout_euro >= min && rex.cout_euro < max;
        })),
  );
};
