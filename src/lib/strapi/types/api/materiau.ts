// Type dérivé de la requête des fiches solutions complètes (voir `src/lib/strapi/queries/fichesSolutionsQueries.ts`) :
// les matériaux ne sont récupérés qu'à travers leur fiche solution.
import type { FicheSolution } from "./fiche-solution";

export type Materiau = FicheSolution["materiaux"][number];

// Valeurs de l'énumération Strapi, utilisées pour construire les libellés d'unités.
export enum CoutUnite {
  MetreCarre = "metreCarre",
  Lineaire = "lineaire",
  MetreCube = "metreCube",
  Unite = "unite",
  MegaWattHeure = "megaWattHeure",
  KiloWatt = "kiloWatt",
}
