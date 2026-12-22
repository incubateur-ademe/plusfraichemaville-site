// Types dérivés des requêtes générées par graphql-codegen (voir `src/lib/strapi/queries/aideDecisionQueries.ts`).
// Ne pas écrire ces types à la main : ils suivent automatiquement les champs demandés dans les requêtes.
import type { GetAideDecisionEtapeHistoryQuery, GetAideDecisionEtapesQuery } from "@/src/generated/strapi/graphql";
import type { WithoutNullListItems } from "@/src/lib/strapi/helpers/strapiArrayUtils";

export type AideDecisionEtape = WithoutNullListItems<
  NonNullable<GetAideDecisionEtapesQuery["aideDecisionEtapes"][number]>
>;
export type AideDecisionEtapeSuivante = AideDecisionEtape["etapes_suivantes"][number];
export type AideDecisionFicheSolution = AideDecisionEtape["fiches_solutions"][number];
// Étape et ses étapes précédentes, pour construire le fil d'Ariane de l'aide à la décision.
export type AideDecisionEtapeWithHistory = WithoutNullListItems<
  NonNullable<GetAideDecisionEtapeHistoryQuery["aideDecisionEtapes"][number]>
>;
