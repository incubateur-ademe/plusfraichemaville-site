// Type dérivé de la requête des fiches solutions complètes (voir `src/lib/strapi/queries/fichesSolutionsQueries.ts`) :
// les cobénéfices ne sont récupérés qu'à travers leur fiche solution.
import type { Enum_Cobenefice_Icone } from "@/src/generated/strapi/graphql";
import type { FicheSolution } from "./fiche-solution";

export type Cobenefice = FicheSolution["cobenefices"][number];
export type CobeneficeIcone = Enum_Cobenefice_Icone;
