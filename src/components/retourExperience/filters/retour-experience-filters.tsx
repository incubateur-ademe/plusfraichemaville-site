"use client";

import { SearchParamFiltersBar } from "@/src/components/filters/search-param-filters-bar";
import { REX_FILTER_NAMES } from "@/src/components/retourExperience/filters/retour-experience-filters-helpers";
import { DEFINED_ESPACES } from "@/src/helpers/type-espace-filter";
import { ALL_REGIONS } from "@/src/helpers/regions";
import { TEMPORALITES_RETOUR_EXPERIENCE } from "@/src/helpers/retourExperience/temporaliteRetourExperience";
import { BUDGET_RANGES } from "@/src/helpers/budget-ranges";

const ESPACE_OPTIONS = DEFINED_ESPACES.map((espace) => ({ label: espace.label, value: espace.code }));
const REGION_OPTIONS = ALL_REGIONS.map((region) => ({ label: region.label, value: region.code }));
const TEMPORALITE_OPTIONS = TEMPORALITES_RETOUR_EXPERIENCE.map((t) => ({ label: t.label, value: t.code }));
const BUDGET_OPTIONS = Object.entries(BUDGET_RANGES).map(([key, range]) => ({ label: range.label, value: key }));

export const RetourExperienceFilters = () => (
  <SearchParamFiltersBar
    filters={[
      {
        filterName: REX_FILTER_NAMES.espace,
        label: "Typologie d’espace",
        iconId: "ri-tree-line",
        options: ESPACE_OPTIONS,
        className: "!w-64",
      },
      {
        filterName: REX_FILTER_NAMES.region,
        label: "Zone géographique",
        iconId: "ri-global-line",
        options: REGION_OPTIONS,
        className: "!w-64",
        contentClassName: "max-h-80 overflow-y-auto",
      },
      {
        filterName: REX_FILTER_NAMES.temporalite,
        label: "Temporalité",
        iconId: "fr-icon-time-line",
        options: TEMPORALITE_OPTIONS,
      },
      {
        filterName: REX_FILTER_NAMES.budget,
        label: "Budget",
        iconId: "ri-money-euro-circle-line",
        options: BUDGET_OPTIONS,
      },
    ]}
  />
);
