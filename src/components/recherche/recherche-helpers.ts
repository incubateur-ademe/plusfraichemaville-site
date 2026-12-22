import { strapiJsonToStringArray } from "@/src/lib/strapi/helpers/strapiArrayUtils";
import { SearchableRetourExperienceData } from "@/src/lib/strapi/types/api/retour-experience";
import { getRegionLabelFromCode } from "@/src/helpers/regions";
import {
  SearchableFicheDiagnostic,
  SearchableFicheSolution,
  SearchableRetourExperience,
  SearchableRexDiagnostic,
  SearchableWebinaire,
} from "@/src/components/recherche/recherche-types";
import { espaceCodesToEspacesSearchKeywords } from "@/src/helpers/type-espace-filter";
import { FicheSolutionCardData } from "@/src/lib/strapi/types/api/fiche-solution";
import { getTypeSolutionFromCode } from "@/src/helpers/type-fiche-solution";
import { getClimatLabelFromCode } from "@/src/helpers/retourExperience/climatRetourExperience";
import { FicheDiagnosticCardData } from "@/src/lib/strapi/types/api/fiche-diagnostic";
import { getEchellesThermiquesByFicheDiagnostic } from "@/src/helpers/ficheDiagnostic/echelle-thermique-diagnostic";
import { RetourExperienceDiagnosticListData } from "@/src/lib/strapi/types/api/retour-experience-diagnostic";
import { Webinaire } from "@/src/lib/strapi/types/api/webinaire";

export const mapRexDiagToSearchableRexDiag = (
  rexDiag: RetourExperienceDiagnosticListData,
): SearchableRexDiagnostic => ({
  ...rexDiag,
  searchableKey: ["diagnostic réalisé retour d'experience", rexDiag.titre, rexDiag.lieu].map(normalizeText).join(" "),
});
export const mapWebinaireToSearchableWebinaire = (webinaire: Webinaire): SearchableWebinaire => ({
  ...webinaire,
  searchableKey: ["webinaire", webinaire.titre, webinaire.description].map(normalizeText).join(" "),
});

export const mapRexToSearchableRex = (rex: SearchableRetourExperienceData): SearchableRetourExperience => {
  const relatedFicheSolution = rex.solution_retour_experiences.map((sol) =>
    sol.fiche_solution ? getFicheSolutionSearchableKey(sol.fiche_solution, false) : "",
  );
  return {
    ...rex,
    searchableKey: [
      "projet réalisé retour d'expérience",
      rex.titre,
      `climat ${getClimatLabelFromCode(rex.climat_actuel)}`,
      getRegionLabelFromCode(rex.region?.code) || "",
      espaceCodesToEspacesSearchKeywords(strapiJsonToStringArray(rex.types_espaces)),
      relatedFicheSolution,
    ]
      .flat()
      .map(normalizeText)
      .join(" "),
  };
};

export const mapFicheDiagnosticToSearchableFD = (
  ficheDiagnostic: FicheDiagnosticCardData,
): SearchableFicheDiagnostic => {
  return {
    ...ficheDiagnostic,
    searchableKey: [
      "fiche méthode de diagnostic",
      ficheDiagnostic.titre,
      ficheDiagnostic.nom_scientifique,
      getEchellesThermiquesByFicheDiagnostic(ficheDiagnostic)
        .map((et) => [et.label, et.searchKeywords])
        .flat(),
    ]
      .flat()
      .map(normalizeText)
      .join(" "),
  };
};

type FicheSolutionSearchableFields = Pick<
  FicheSolutionCardData,
  "titre" | "description_courte" | "types_espace" | "type_solution" | "aides_territoires_mots_cles"
>;

const getFicheSolutionSearchableKey = (ficheSolution: FicheSolutionSearchableFields, avecTypeEspace: boolean) => {
  const typeSolution = getTypeSolutionFromCode(ficheSolution.type_solution);
  return [
    "fiche solution",
    avecTypeEspace ? espaceCodesToEspacesSearchKeywords(strapiJsonToStringArray(ficheSolution.types_espace)) : "",
    typeSolution?.searchKeywords,
    typeSolution?.label,
    ficheSolution.titre,
    ficheSolution.description_courte,
    ficheSolution.aides_territoires_mots_cles,
  ]
    .map(normalizeText)
    .join(" ");
};

export const mapFicheSolutionToSearchableFS = (ficheSolution: FicheSolutionCardData): SearchableFicheSolution => ({
  ...ficheSolution,
  searchableKey: getFicheSolutionSearchableKey(ficheSolution, true),
});

export const SEARCH_KEYS_REX = ["searchableKey"];
export const SEARCH_KEYS_FICHE_SOLUTION = ["searchableKey"];
export const SEARCH_KEYS_FICHE_DIAGNOSTIC = ["searchableKey"];
export const SEARCH_KEYS_REX_DIAGNOSTIC = ["searchableKey"];
export const SEARCH_KEYS_WEBINAIRES = ["searchableKey"];

export const normalizeText = (text?: string | null): string =>
  text
    ? text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replaceAll("canicule", "canicule vague de chaleur")
        .toLowerCase()
    : "";
