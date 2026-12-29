// Types dérivés des requêtes générées par graphql-codegen
// (voir `src/lib/strapi/queries/retour-experience-diag-queries.ts`
// et le fragment `RetourExperienceDiagnosticCardInfo` dans `strapiFragments.ts`).
// Ne pas écrire ces types à la main : ils suivent automatiquement les champs demandés dans les requêtes.
import type {
  GetRetoursExperienceDiagCompleteQuery,
  GetRetoursExperienceDiagListQuery,
  GetRetoursExperienceDiagStoryQuery,
  RetourExperienceDiagnosticCardInfoFragment,
} from "@/src/generated/strapi/graphql";
import type { WithoutNullListItems } from "@/src/lib/strapi/helpers/strapiArrayUtils";

type StrapiRetourExperienceDiagnostic<T extends { retourExperienceDiagnostics: unknown[] }> = WithoutNullListItems<
  NonNullable<T["retourExperienceDiagnostics"][number]>
>;

// REX diagnostic complet (page de détail).
export type RetourExperienceDiagnostic = StrapiRetourExperienceDiagnostic<GetRetoursExperienceDiagCompleteQuery>;
// Liste des REX diagnostic (cartes et recherche).
export type RetourExperienceDiagnosticListData = StrapiRetourExperienceDiagnostic<GetRetoursExperienceDiagListQuery>;
// REX diagnostic mis en avant (« stories »).
export type RetourExperienceDiagnosticStory = StrapiRetourExperienceDiagnostic<GetRetoursExperienceDiagStoryQuery>;
// REX diagnostic avec ses contacts, lié depuis une fiche diagnostic ou listé dans l'espace projet.
export type RetourExperienceDiagnosticCardData = WithoutNullListItems<RetourExperienceDiagnosticCardInfoFragment>;

// Champs utilisés par les cartes de REX diagnostic, qui reçoivent aussi bien la liste que les REX liés à une fiche.
export type RetourExperienceDiagnosticCardFields = Pick<
  RetourExperienceDiagnosticListData,
  "documentId" | "titre" | "lieu" | "slug" | "image_principale"
> & {
  contacts?: RetourExperienceDiagnosticCardData["contacts"];
  lien_rex_diagnostics?: {
    fiche_diagnostic: Pick<
      NonNullable<RetourExperienceDiagnosticCardData["lien_rex_diagnostics"][number]["fiche_diagnostic"]>,
      "documentId" | "nom_scientifique" | "image_icone"
    > | null;
  }[];
};
export type LienRexDiagnostic = RetourExperienceDiagnostic["lien_rex_diagnostics"][number];
