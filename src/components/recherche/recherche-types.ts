import { SearchableRetourExperienceData } from "@/src/lib/strapi/types/api/retour-experience";
import { FicheSolutionCardData } from "@/src/lib/strapi/types/api/fiche-solution";
import { RetourExperienceDiagnosticListData } from "@/src/lib/strapi/types/api/retour-experience-diagnostic";
import { FicheDiagnosticCardData } from "@/src/lib/strapi/types/api/fiche-diagnostic";
import { Webinaire } from "@/src/lib/strapi/types/api/webinaire";

export type SearchResult = {
  retoursExperience: SearchableRetourExperienceData[];
  retoursExperienceDiagnostic: RetourExperienceDiagnosticListData[];
  fichesSolutions: FicheSolutionCardData[];
  ficheDiagnostics: FicheDiagnosticCardData[];
  webinaires: Webinaire[];
};

export type SearchableRetourExperience = SearchableRetourExperienceData & SearchableItem;
export type SearchableFicheSolution = FicheSolutionCardData & SearchableItem;
export type SearchableFicheDiagnostic = FicheDiagnosticCardData & SearchableItem;
export type SearchableRexDiagnostic = RetourExperienceDiagnosticListData & SearchableItem;
export type SearchableWebinaire = Webinaire & SearchableItem;

type SearchableItem = {
  searchableKey: string;
};
