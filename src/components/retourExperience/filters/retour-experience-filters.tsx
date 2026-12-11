"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CheckboxSearchParamFilter } from "@/src/components/filters/checkbox-search-param-filter";
import { REX_FILTER_NAMES } from "@/src/components/retourExperience/filters/retour-experience-filters-helpers";
import { DEFINED_ESPACES } from "@/src/helpers/type-espace-filter";
import { ALL_REGIONS } from "@/src/helpers/regions";
import { TEMPORALITES_RETOUR_EXPERIENCE } from "@/src/helpers/retourExperience/temporaliteRetourExperience";
import { BUDGET_RANGES } from "@/src/helpers/budget-ranges";

const ESPACE_OPTIONS = DEFINED_ESPACES.map((espace) => ({ label: espace.label, value: espace.code }));
const REGION_OPTIONS = ALL_REGIONS.map((region) => ({ label: region.label, value: region.code }));
const TEMPORALITE_OPTIONS = TEMPORALITES_RETOUR_EXPERIENCE.map((t) => ({ label: t.label, value: t.code }));
const BUDGET_OPTIONS = Object.entries(BUDGET_RANGES).map(([key, range]) => ({ label: range.label, value: key }));

export const RetourExperienceFilters = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const clearAllFilters = () => {
    const params = new URLSearchParams(searchParams);
    Object.values(REX_FILTER_NAMES).forEach((filterName) => params.delete(filterName));
    router.push(pathname + "?" + params.toString(), { scroll: false });
  };

  return (
    <div className="mb-8 mt-8">
      <div className="flex w-fit flex-wrap">
        <CheckboxSearchParamFilter
          filterName={REX_FILTER_NAMES.espace}
          label="Typologie d’espace"
          iconId="ri-tree-line"
          options={ESPACE_OPTIONS}
          className="!w-64"
        />
        <CheckboxSearchParamFilter
          filterName={REX_FILTER_NAMES.region}
          label="Zone géographique"
          iconId="ri-global-line"
          options={REGION_OPTIONS}
          className="!w-64"
          contentClassName="max-h-80 overflow-y-auto"
        />
        <CheckboxSearchParamFilter
          filterName={REX_FILTER_NAMES.temporalite}
          label="Temporalité"
          iconId="fr-icon-time-line"
          options={TEMPORALITE_OPTIONS}
        />
        <CheckboxSearchParamFilter
          filterName={REX_FILTER_NAMES.budget}
          label="Budget"
          iconId="ri-money-euro-circle-line"
          options={BUDGET_OPTIONS}
        />
      </div>
      <button className="hover:!bg-transparent mt-4 text-base underline" onClick={clearAllFilters}>
        Effacer tous les filtres
      </button>
    </div>
  );
};
