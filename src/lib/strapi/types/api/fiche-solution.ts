// Types dérivés des requêtes générées par graphql-codegen (voir `src/lib/strapi/queries/fichesSolutionsQueries.ts`
// et le fragment `FicheSolutionCardInfo` dans `strapiFragments.ts`).
// Ne pas écrire ces types à la main : ils suivent automatiquement les champs demandés dans les requêtes.
import type {
  FicheSolutionCardInfoFragment,
  FicheSolutionSmallCardInfoFragment,
  GetFichesSolutionsCardWithCobeneficesQuery,
  GetFichesSolutionsCompleteQuery,
} from "@/src/generated/strapi/graphql";
import type { WithoutNullListItems } from "@/src/lib/strapi/helpers/strapiArrayUtils";

// Fiche solution complète (page de détail).
export type FicheSolution = WithoutNullListItems<
  NonNullable<GetFichesSolutionsCompleteQuery["ficheSolutions"][number]>
>;
// Fiche solution réduite aux informations des cartes (listes, recherche, …). Une `FicheSolution` complète est aussi une `FicheSolutionCardData`.
export type FicheSolutionCardData = WithoutNullListItems<FicheSolutionCardInfoFragment>;
// Fiche solution réduite au minimum (fiches liées à un retour d'expérience).
export type FicheSolutionSmallCardData = WithoutNullListItems<FicheSolutionSmallCardInfoFragment>;
export const isFicheSolutionCardData = (
  ficheSolution: FicheSolutionSmallCardData | FicheSolutionCardData,
): ficheSolution is FicheSolutionCardData => "cout_minimum" in ficheSolution;
export type FicheSolutionCardWithCobeneficesData = WithoutNullListItems<
  NonNullable<GetFichesSolutionsCardWithCobeneficesQuery["ficheSolutions"][number]>
>;

// Valeurs des énumérations Strapi, utilisées pour construire les listes de libellés.
export enum TypeSolution {
  Bleue = "bleue",
  Verte = "verte",
  Grise = "grise",
  Douce = "douce",
}
export enum PorteeBaisseTemperature {
  Air = "air",
  Surface = "surface",
  Interieur = "interieur",
  Ressentie = "ressentie",
}
export enum CoutEntretienUnite {
  MetreCarre = "metreCarre",
  Lineaire = "lineaire",
  MetreCube = "metreCube",
  Unite = "unite",
  MegaWattHeure = "megaWattHeure",
  KiloWatt = "kiloWatt",
}
export enum CoutUnite {
  MetreCarre = "metreCarre",
  MegaWattHeure = "megaWattHeure",
}
