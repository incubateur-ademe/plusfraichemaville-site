"use server";

import { graphql } from "@/src/generated/strapi/gql";
import type { FicheDiagnosticFiltersInput } from "@/src/generated/strapi/graphql";
import { strapiTypedGraphQLCall } from "@/src/lib/strapi/strapiClient";
import { safeReturnStrapiEntities, safeReturnStrapiEntity } from "@/src/lib/strapi/helpers/strapiArrayUtils";
import {
  getStrapiLienRexDiagnosticFilter,
  getStrapiPublicationStatus,
  getStrapiPublishedRelationFilter,
} from "@/src/lib/strapi/queries/commonStrapiFilters";
import { FicheDiagnostic, FicheDiagnosticCardData } from "@/src/lib/strapi/types/api/fiche-diagnostic";

// Après toute modification d'une requête de ce fichier : `pnpm run strapi:codegen`.
// Les fragments utilisés (`FicheDiagnosticCardInfo`, `ImageInfo`, …) sont définis dans `strapiFragments.ts`.
const GET_FICHES_DIAGNOSTIC_COMPLETE = graphql(`
  query GetFichesDiagnosticComplete(
    $status: PublicationStatus
    $filters: FicheDiagnosticFiltersInput
    $publishedFicheDiagnosticFilters: FicheDiagnosticFiltersInput
    $lienRexDiagnosticFilters: LienRexDiagnosticFiltersInput
  ) {
    ficheDiagnostics(status: $status, filters: $filters) {
      ...FicheDiagnosticCardInfo
      description
      etapes_mise_en_oeuvre {
        titre
        description
      }
      fiches_diagnostics_associees(filters: $publishedFicheDiagnosticFilters) {
        ...FicheDiagnosticCardInfo
      }
      materiel
      besoin
      indicateurs
      explication_source
      avantage_description
      vigilance_description
      en_savoir_plus_description
      partenaire
      updatedAt
      publishedAt
    }
  }
`);

const GET_FICHES_DIAGNOSTIC_CARD = graphql(`
  query GetFichesDiagnosticCard(
    $status: PublicationStatus
    $sort: [String]
    $lienRexDiagnosticFilters: LienRexDiagnosticFiltersInput
  ) {
    ficheDiagnostics(status: $status, sort: $sort) {
      ...FicheDiagnosticCardInfo
    }
  }
`);

const getFichesDiagnosticComplete = async (filters: FicheDiagnosticFiltersInput, tag: string) => {
  const apiResponse = await strapiTypedGraphQLCall(GET_FICHES_DIAGNOSTIC_COMPLETE, {
    tag,
    variables: {
      status: getStrapiPublicationStatus(),
      filters,
      publishedFicheDiagnosticFilters: getStrapiPublishedRelationFilter(),
      lienRexDiagnosticFilters: getStrapiLienRexDiagnosticFilter(),
    },
  });
  return safeReturnStrapiEntity(apiResponse?.ficheDiagnostics);
};

export async function getAllFichesDiagnostic(): Promise<FicheDiagnosticCardData[]> {
  const apiResponse = await strapiTypedGraphQLCall(GET_FICHES_DIAGNOSTIC_CARD, {
    tag: "get-all-fiches-diagnostic",
    variables: {
      status: getStrapiPublicationStatus(),
      sort: ["updatedAt:desc"],
      lienRexDiagnosticFilters: getStrapiLienRexDiagnosticFilter(),
    },
  });
  return safeReturnStrapiEntities(apiResponse?.ficheDiagnostics);
}

export async function getFicheDiagnosticBySlug(slug: string): Promise<FicheDiagnostic | null> {
  return getFichesDiagnosticComplete({ slug: { eq: slug } }, `get-fiche-diagnostic-by-slug-${slug}`);
}

export async function getFicheDiagnosticById(id: string): Promise<FicheDiagnostic | null> {
  return getFichesDiagnosticComplete({ documentId: { eq: id } }, `get-fiche-diagnostic-by-id-${id}`);
}
