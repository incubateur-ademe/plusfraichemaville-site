// Type dérivé de la requête des fiches solutions complètes (voir `src/lib/strapi/queries/fichesSolutionsQueries.ts`) :
// les matériaux ne sont récupérés qu'à travers leur fiche solution.
import type { FicheSolution } from "./fiche-solution";

export type Materiau = FicheSolution["materiaux"][number];
