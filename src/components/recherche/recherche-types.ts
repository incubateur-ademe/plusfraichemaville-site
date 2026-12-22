import { SearchableRetourExperienceData } from "@/src/lib/strapi/types/api/retour-experience";
import { FicheSolutionCardData } from "@/src/lib/strapi/types/api/fiche-solution";
import { RetourExperienceDiagnostic } from "@/src/lib/strapi/types/api/retour-experience-diagnostic";
import { FicheDiagnostic } from "@/src/lib/strapi/types/api/fiche-diagnostic";
import { Webinaire } from "@/src/lib/strapi/types/api/webinaire";

export type SearchResult = {
  retoursExperience: SearchableRetourExperienceData[];
  retoursExperienceDiagnostic: RetourExperienceDiagnostic[];
  fichesSolutions: FicheSolutionCardData[];
  ficheDiagnostics: FicheDiagnostic[];
  webinaires: Webinaire[];
};

export type SearchableRetourExperience = SearchableRetourExperienceData & SearchableItem;
export type SearchableFicheSolution = FicheSolutionCardData & SearchableItem;
export type SearchableFicheDiagnostic = FicheDiagnostic & SearchableItem;
export type SearchableRexDiagnostic = RetourExperienceDiagnostic & SearchableItem;
export type SearchableWebinaire = Webinaire & SearchableItem;

type SearchableItem = {
  searchableKey: string;
};
