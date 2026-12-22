import { strapiJsonToStringArray } from "@/src/lib/strapi/helpers/strapiArrayUtils";
import { FicheDiagnosticCardData } from "@/src/lib/strapi/types/api/fiche-diagnostic";
import {
  ECHELLE_THERMIQUE_DIAG_CONFORT_THERMIQUE,
  ECHELLE_THERMIQUE_DIAG_ICU,
} from "@/src/helpers/ficheDiagnostic/echelle-thermique-diagnostic";

// Same threshold (in months) as the "fast" delay displayed on fiche diagnostic cards
const DUREE_THRESHOLD_MONTHS = 2;

export const ECHELLE_THERMIQUE_OPTIONS = [
  { label: "Mesure de l'ICU", value: ECHELLE_THERMIQUE_DIAG_ICU.code },
  { label: "Évaluation du confort thermique", value: ECHELLE_THERMIQUE_DIAG_CONFORT_THERMIQUE.code },
];

const DUREES = {
  LESS_THAN_2_MONTHS: {
    label: "Moins de 2 mois",
    match: (fd: FicheDiagnosticCardData) =>
      fd.delai_min != null && fd.delai_max != null && (fd.delai_min + fd.delai_max) / 2 <= DUREE_THRESHOLD_MONTHS,
  },
  MORE_THAN_2_MONTHS: {
    label: "Plus de 2 mois",
    match: (fd: FicheDiagnosticCardData) =>
      fd.delai_min != null && fd.delai_max != null && (fd.delai_min + fd.delai_max) / 2 > DUREE_THRESHOLD_MONTHS,
  },
};

// A fiche belongs to the range containing its cout_max (min excluded, max included)
const budgetRangeMatch = (minEuros: number, maxEuros: number) => (fd: FicheDiagnosticCardData) =>
  fd.cout_max != null && fd.cout_max > minEuros && fd.cout_max <= maxEuros;

const BUDGETS = {
  LESS_THAN_5K: { label: "Moins de 5k€", match: budgetRangeMatch(-Infinity, 5000) },
  FROM_5K_TO_15K: { label: "De 5k€ à 15k€", match: budgetRangeMatch(5000, 15000) },
  MORE_THAN_15K: { label: "Plus de 15k€", match: budgetRangeMatch(15000, Infinity) },
};

type DureeKey = keyof typeof DUREES;
type BudgetKey = keyof typeof BUDGETS;

export const DUREE_OPTIONS = Object.entries(DUREES).map(([value, { label }]) => ({ label, value }));
export const BUDGET_OPTIONS = Object.entries(BUDGETS).map(([value, { label }]) => ({ label, value }));

export type FicheDiagnosticFilters = {
  echelleThermique: string[];
  duree: string[];
  budget: string[];
};

export const filterFichesDiagnostic = (fichesDiagnostic: FicheDiagnosticCardData[], filters: FicheDiagnosticFilters) =>
  fichesDiagnostic.filter(
    (fd) =>
      (filters.echelleThermique.length === 0 ||
        strapiJsonToStringArray(fd.echelle_thermique).some((echelle) => filters.echelleThermique.includes(echelle))) &&
      (filters.duree.length === 0 || filters.duree.some((key) => key in DUREES && DUREES[key as DureeKey].match(fd))) &&
      (filters.budget.length === 0 ||
        filters.budget.some((key) => key in BUDGETS && BUDGETS[key as BudgetKey].match(fd))),
  );
