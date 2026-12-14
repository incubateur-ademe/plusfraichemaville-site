"use client";

import { SearchParamFiltersBar } from "@/src/components/filters/search-param-filters-bar";
import {
  BUDGET_OPTIONS,
  DELAI_TRAVAUX_OPTIONS,
  FICHE_SOLUTION_FILTER_NAMES,
} from "@/src/components/ficheSolution/filters/fiche-solution-filters-helpers";
import { DEFINED_ESPACES } from "@/src/helpers/type-espace-filter";
import { ALL_TYPES_SOLUTION } from "@/src/helpers/type-fiche-solution";
import { ALL_BAISSES_TEMPERATURE_FICHE_SOLUTION } from "@/src/helpers/baisseTemperatureFicheSolution";

const ESPACE_OPTIONS = DEFINED_ESPACES.map((espace) => ({ label: espace.label, value: espace.code }));
const TYPE_SOLUTION_OPTIONS = ALL_TYPES_SOLUTION.map((type) => ({ label: type.label, value: type.code }));
const BAISSE_TEMPERATURE_OPTIONS = ALL_BAISSES_TEMPERATURE_FICHE_SOLUTION.map((baisse) => ({
  label: baisse.label,
  value: baisse.code,
}));

export const FicheSolutionFilters = () => (
  <SearchParamFiltersBar
    filters={[
      {
        filterName: FICHE_SOLUTION_FILTER_NAMES.espace,
        label: "Typologie d’espace",
        iconId: "ri-tree-line",
        options: ESPACE_OPTIONS,
        className: "!w-64",
      },
      {
        filterName: FICHE_SOLUTION_FILTER_NAMES.typeSolution,
        label: "Type de solution",
        iconId: "fr-icon-leaf-fill",
        options: TYPE_SOLUTION_OPTIONS,
        className: "!w-60",
      },
      {
        filterName: FICHE_SOLUTION_FILTER_NAMES.baisseTemperature,
        label: "Baisse de température",
        iconId: "ri-temp-cold-line",
        options: BAISSE_TEMPERATURE_OPTIONS,
        className: "!w-72",
      },
      {
        filterName: FICHE_SOLUTION_FILTER_NAMES.delaiTravaux,
        label: "Durée des travaux",
        iconId: "fr-icon-time-line",
        options: DELAI_TRAVAUX_OPTIONS,
        className: "!w-60",
      },
      {
        filterName: FICHE_SOLUTION_FILTER_NAMES.budget,
        label: "Budget",
        iconId: "fr-icon-money-euro-circle-line",
        options: BUDGET_OPTIONS,
        className: "!w-44",
      },
    ]}
  />
);
