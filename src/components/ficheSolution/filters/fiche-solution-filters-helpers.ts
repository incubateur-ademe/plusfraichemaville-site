import { strapiJsonToStringArray } from "@/src/lib/strapi/helpers/strapiArrayUtils";
import { FicheSolutionCardData } from "@/src/lib/strapi/types/api/fiche-solution";
import { TYPE_SOLUTION_FILTER_NAME } from "@/src/helpers/routes";
import { getBaisseTemperatureFicheSolutionFromTemperature } from "@/src/helpers/baisseTemperatureFicheSolution";
import { COUT_AVERAGE, COUT_CHEAP, COUT_EXPENSIVE, getCoutFiche } from "@/src/helpers/cout/cout-fiche-solution";
import { TypeFiche } from "@/src/helpers/common";

export const FICHE_SOLUTION_FILTER_NAMES = {
  espace: "espaceFilter",
  typeSolution: TYPE_SOLUTION_FILTER_NAME,
  baisseTemperature: "baisseTemperatureFilter",
  delaiTravaux: "delaiTravauxFilter",
  cout: "coutFilter",
} as const;

export type FicheSolutionSearchParams = Partial<
  Record<(typeof FICHE_SOLUTION_FILTER_NAMES)[keyof typeof FICHE_SOLUTION_FILTER_NAMES], string | undefined>
>;

// Same thresholds (in months, on the average delay) as the delay icons displayed on fiche solution cards
const averageDelai = (fs: FicheSolutionCardData) =>
  fs.delai_travaux_minimum != null && fs.delai_travaux_maximum != null
    ? (fs.delai_travaux_minimum + fs.delai_travaux_maximum) / 2
    : null;

const delaiRangeMatch = (minMonths: number, maxMonths: number) => (fs: FicheSolutionCardData) => {
  const delai = averageDelai(fs);
  return delai != null && delai > minMonths && delai <= maxMonths;
};

const DELAIS_TRAVAUX = {
  LESS_THAN_3_MONTHS: { label: "Moins de 3 mois", match: delaiRangeMatch(-Infinity, 3) },
  FROM_3_TO_7_MONTHS: { label: "Entre 3 et 7 mois", match: delaiRangeMatch(3, 7) },
  MORE_THAN_7_MONTHS: { label: "Plus de 7 mois", match: delaiRangeMatch(7, Infinity) },
};

type DelaiTravauxKey = keyof typeof DELAIS_TRAVAUX;

export const DELAI_TRAVAUX_OPTIONS = Object.entries(DELAIS_TRAVAUX).map(([value, { label }]) => ({ label, value }));

// Same thresholds as the cost icons displayed on fiche solution cards
const COUTS = {
  FAIBLE: { label: "Faible", cout: COUT_CHEAP },
  MOYEN: { label: "Moyen", cout: COUT_AVERAGE },
  ELEVE: { label: "Élevé", cout: COUT_EXPENSIVE },
};

type BudgetKey = keyof typeof COUTS;

export const COUT_OPTIONS = Object.entries(COUTS).map(([value, { label }]) => ({ label, value }));

const budgetMatch = (key: string, fs: FicheSolutionCardData) => {
  if (!(key in COUTS)) {
    return false;
  }
  const cout = getCoutFiche(TypeFiche.solution, fs.cout_minimum, fs.cout_maximum, fs.cout_unite);
  return cout != null && cout === COUTS[key as BudgetKey].cout;
};

const splitParam = (param?: string) => (param ? param.split(",").filter(Boolean) : []);

export const filterFichesSolutions = (
  fichesSolutions: FicheSolutionCardData[],
  searchParams: FicheSolutionSearchParams,
) => {
  const espaces = splitParam(searchParams.espaceFilter);
  const typesSolution = splitParam(searchParams.typeSolutionFilter);
  const baissesTemperature = splitParam(searchParams.baisseTemperatureFilter);
  const delaisTravaux = splitParam(searchParams.delaiTravauxFilter);
  const budgets = splitParam(searchParams.coutFilter);

  return fichesSolutions.filter(
    (fs) =>
      (espaces.length === 0 || espaces.some((espace) => strapiJsonToStringArray(fs.types_espace).includes(espace))) &&
      (typesSolution.length === 0 || (!!fs.type_solution && typesSolution.includes(fs.type_solution))) &&
      (baissesTemperature.length === 0 ||
        baissesTemperature.includes(
          getBaisseTemperatureFicheSolutionFromTemperature(fs.baisse_temperature || 0).code,
        )) &&
      (delaisTravaux.length === 0 ||
        delaisTravaux.some((key) => key in DELAIS_TRAVAUX && DELAIS_TRAVAUX[key as DelaiTravauxKey].match(fs))) &&
      (budgets.length === 0 || budgets.some((key) => budgetMatch(key, fs))),
  );
};
