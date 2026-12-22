// Types dérivés des requêtes générées par graphql-codegen (voir `src/lib/strapi/queries/retoursExperienceQueries.ts`
// et le fragment `RetourExperienceCardInfo` dans `strapiFragments.ts`).
// Ne pas écrire ces types à la main : ils suivent automatiquement les champs demandés dans les requêtes.
import type {
  GetRetoursExperienceAquagirQuery,
  GetRetoursExperienceCompleteQuery,
  GetRetoursExperienceListQuery,
  GetRetoursExperienceWithContactsQuery,
  GetSearchableRetoursExperienceQuery,
  RetourExperienceCardInfoFragment,
} from "@/src/generated/strapi/graphql";
import type { WithoutNullListItems } from "@/src/lib/strapi/helpers/strapiArrayUtils";

type StrapiRetourExperience<T extends { retourExperiences: unknown[] }> = WithoutNullListItems<
  NonNullable<T["retourExperiences"][number]>
>;

// Retour d'expérience complet (page de détail).
export type RetourExperience = StrapiRetourExperience<GetRetoursExperienceCompleteQuery>;
// Retour d'expérience réduit aux informations des cartes. Les autres types de retour d'expérience en sont des sur-ensembles.
export type RetourExperienceCardData = WithoutNullListItems<RetourExperienceCardInfoFragment>;
// Liste des retours d'expérience (cartes + champs utilisés par les filtres).
export type RetourExperienceListData = StrapiRetourExperience<GetRetoursExperienceListQuery>;
// Retours d'expérience indexés par la recherche globale.
export type SearchableRetourExperienceData = StrapiRetourExperience<GetSearchableRetoursExperienceQuery>;
// Retours d'expérience de l'annuaire, avec leurs contacts.
export type RetourExperienceWithContacts = StrapiRetourExperience<GetRetoursExperienceWithContactsQuery>;
export type RetourExperienceContact = NonNullable<RetourExperienceWithContacts["contacts"]>[number];
// Retours d'expérience exportés vers Aquagir.
export type RetourExperienceAquagir = StrapiRetourExperience<GetRetoursExperienceAquagirQuery>;

// Valeurs des énumérations Strapi, utilisées pour construire les listes de libellés.
export enum ClimatActuel {
  Oceanique = "oceanique",
  Mediterraneen = "mediterraneen",
  SemiAride = "semi_aride",
  SemiContinental = "semi_continental",
  Equatorial = "equatorial",
  Tempere = "tempere",
  Tropical = "tropical",
}
export enum ClimatFutur {
  Oceanique = "oceanique",
  Mediterraneen = "mediterraneen",
  SemiAride = "semi_aride",
  SemiContinental = "semi_continental",
  Equatorial = "equatorial",
  Tempere = "tempere",
  Tropical = "tropical",
}
export enum Temporalite {
  CourtTerme = "court_terme",
  MoyenTerme = "moyen_terme",
  LongTerme = "long_terme",
}
