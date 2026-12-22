// Types dérivés des requêtes générées par graphql-codegen (voir `src/lib/strapi/queries/fiches-diagnostic-queries.ts`
// et le fragment `FicheDiagnosticCardInfo` dans `strapiFragments.ts`).
// Ne pas écrire ces types à la main : ils suivent automatiquement les champs demandés dans les requêtes.
import type { FicheDiagnosticCardInfoFragment, GetFichesDiagnosticCompleteQuery } from "@/src/generated/strapi/graphql";
import type { WithoutNullListItems } from "@/src/lib/strapi/helpers/strapiArrayUtils";

// Fiche diagnostic complète (page de détail). Une `FicheDiagnostic` est aussi une `FicheDiagnosticCardData`.
export type FicheDiagnostic = WithoutNullListItems<
  NonNullable<GetFichesDiagnosticCompleteQuery["ficheDiagnostics"][number]>
>;
// Fiche diagnostic réduite aux informations des cartes.
export type FicheDiagnosticCardData = WithoutNullListItems<FicheDiagnosticCardInfoFragment>;

// Champs utilisés par la carte d'une fiche diagnostic : aussi récupérés pour les fiches liées à un REX diagnostic.
export type FicheDiagnosticCardFields = Pick<
  FicheDiagnosticCardData,
  | "documentId"
  | "titre"
  | "slug"
  | "nom_scientifique"
  | "image_icone"
  | "echelle_thermique"
  | "cout_min"
  | "cout_max"
  | "delai_min"
  | "delai_max"
>;

// Valeurs de l'énumération Strapi.
export enum Methode {
  Observation = "observation",
  Enquete = "enquete",
  SimulationNumerique = "simulation_numerique",
  AnalyseSpatiale = "analyse_spatiale",
  ModelisationSpatiale = "modelisation_spatiale",
}
