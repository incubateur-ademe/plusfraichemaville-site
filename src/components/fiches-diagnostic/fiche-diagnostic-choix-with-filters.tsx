"use client";

import { useMemo, useState } from "react";
import { FicheDiagnosticCard } from "./fiche-diagnostic-card";
import { FicheDiagnosticCardData } from "@/src/lib/strapi/types/api/fiche-diagnostic";
import { CheckboxFilterDropdown } from "@/src/components/filters/checkbox-filter-dropdown";
import {
  BUDGET_OPTIONS,
  DUREE_OPTIONS,
  ECHELLE_THERMIQUE_OPTIONS,
  filterFichesDiagnostic,
  FicheDiagnosticFilters,
} from "./fiche-diagnostic-filters-helpers";

const EMPTY_FILTERS: FicheDiagnosticFilters = { echelleThermique: [], duree: [], budget: [] };

export const FicheDiagnosticChoixWithFilters = ({
  allFichesDiagnostics,
}: {
  allFichesDiagnostics: FicheDiagnosticCardData[];
}) => {
  const [filters, setFilters] = useState<FicheDiagnosticFilters>(EMPTY_FILTERS);

  const filteredFichesDiagnostics = useMemo(
    () => filterFichesDiagnostic(allFichesDiagnostics, filters),
    [allFichesDiagnostics, filters],
  );

  const toggle = (filterKey: keyof FicheDiagnosticFilters) => (value: string) =>
    setFilters((state) => ({
      ...state,
      [filterKey]: state[filterKey].includes(value)
        ? state[filterKey].filter((v) => v !== value)
        : [...state[filterKey], value],
    }));

  const isSelected = (filterKey: keyof FicheDiagnosticFilters) => (value: string) => filters[filterKey].includes(value);

  return (
    <>
      <h2 className="!mb-1 text-pfmv-navy">Les méthodes de diagnostic existantes</h2>
      <div className="mb-6">
        {"Il est recommandé d'anticiper toutes ces méthodes en amont du choix des solutions et des travaux."}
      </div>
      <div className="mb-9 flex flex-wrap items-center gap-x-6 gap-y-4">
        <div className="flex w-fit flex-wrap">
          <CheckboxFilterDropdown
            label="Échelle thermique"
            iconId="ri-temp-hot-line"
            options={ECHELLE_THERMIQUE_OPTIONS}
            isSelected={isSelected("echelleThermique")}
            onToggle={toggle("echelleThermique")}
            className="!w-64"
          />
          <CheckboxFilterDropdown
            label="Durée du diagnostic"
            iconId="fr-icon-time-line"
            options={DUREE_OPTIONS}
            isSelected={isSelected("duree")}
            onToggle={toggle("duree")}
            className="!w-64"
          />
          <CheckboxFilterDropdown
            label="Budget"
            iconId="ri-money-euro-circle-line"
            options={BUDGET_OPTIONS}
            isSelected={isSelected("budget")}
            onToggle={toggle("budget")}
          />
        </div>
        <button className="hover:!bg-transparent text-base underline" onClick={() => setFilters(EMPTY_FILTERS)}>
          Effacer tous les filtres
        </button>
      </div>
      <div className="flex flex-wrap gap-6 pb-10">
        {filteredFichesDiagnostics.map((fd) => (
          <FicheDiagnosticCard key={fd.documentId} ficheDiagnostic={fd} />
        ))}
      </div>
    </>
  );
};
