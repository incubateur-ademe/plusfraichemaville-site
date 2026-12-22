"use server";
import "server-only";

import { graphql } from "@/src/generated/strapi/gql";
import type { AideDecisionEtapeFiltersInput } from "@/src/generated/strapi/graphql";
import { strapiTypedGraphQLCall } from "@/src/lib/strapi/strapiClient";
import {
  AideDecisionEtapeHistory,
  getStrapiPublicationStatus,
  getStrapiPublishedRelationFilter,
  getStrapiSolutionRetourExperienceFilter,
} from "@/src/lib/strapi/queries/commonStrapiFilters";
import { getHistoryFromAideDecisionEtape } from "@/src/lib/strapi/helpers/getHistoryFromAideDecision";
import { safeReturnStrapiEntities, safeReturnStrapiEntity } from "@/src/lib/strapi/helpers/strapiArrayUtils";
import { AideDecisionEtape } from "@/src/lib/strapi/types/api/aide-decision-etape";

// Après toute modification d'une requête de ce fichier : `pnpm run strapi:codegen`.
// Les fragments utilisés (`FicheSolutionCardInfo`, `ImageInfo`, …) sont définis dans `strapiFragments.ts`.
const GET_AIDE_DECISION_ETAPES = graphql(`
  query GetAideDecisionEtapes(
    $status: PublicationStatus
    $filters: AideDecisionEtapeFiltersInput
    $sort: [String]
    $publishedFicheSolutionFilters: FicheSolutionFiltersInput
    $publishedAideDecisionEtapeFilters: AideDecisionEtapeFiltersInput
    $solutionRetourExperienceFilters: SolutionRetourExperienceFiltersInput
  ) {
    aideDecisionEtapes(status: $status, filters: $filters, sort: $sort) {
      documentId
      nom
      description
      slug
      image {
        ...ImageInfo
      }
      question_suivante
      etape_precedente {
        slug
      }
      fiches_solutions(filters: $publishedFicheSolutionFilters) {
        ...FicheSolutionCardInfo
        solution_retour_experiences(filters: $solutionRetourExperienceFilters) {
          retour_experience {
            ...RetourExperienceCardInfo
          }
        }
      }
      etapes_suivantes(filters: $publishedAideDecisionEtapeFilters) {
        documentId
        nom
        description
        slug
        image {
          ...ImageInfo
        }
      }
    }
  }
`);

const GET_AIDE_DECISION_ETAPE_HISTORY = graphql(`
  query GetAideDecisionEtapeHistory($status: PublicationStatus, $slug: String) {
    aideDecisionEtapes(status: $status, filters: { slug: { eq: $slug } }) {
      documentId
      nom
      slug
      image {
        ...ImageInfo
      }
      etape_precedente {
        nom
        slug
        image {
          ...ImageInfo
        }
        etape_precedente {
          nom
          slug
          image {
            ...ImageInfo
          }
          etape_precedente {
            nom
            slug
            image {
              ...ImageInfo
            }
          }
        }
      }
    }
  }
`);

const getAideDecisionEtapes = async (tag: string, filters: AideDecisionEtapeFiltersInput, sort?: string[]) => {
  const apiResponse = await strapiTypedGraphQLCall(GET_AIDE_DECISION_ETAPES, {
    tag,
    variables: {
      status: getStrapiPublicationStatus(),
      filters,
      sort,
      publishedFicheSolutionFilters: getStrapiPublishedRelationFilter(),
      publishedAideDecisionEtapeFilters: getStrapiPublishedRelationFilter(),
      solutionRetourExperienceFilters: getStrapiSolutionRetourExperienceFilter(),
    },
  });
  return apiResponse?.aideDecisionEtapes;
};

export async function getAideDecisionFirstSteps(): Promise<AideDecisionEtape[]> {
  return safeReturnStrapiEntities(
    await getAideDecisionEtapes("aide-decision-first-step", { etape_precedente: { documentId: { null: true } } }, [
      "rank:asc",
    ]),
  );
}

export async function getAideDecisionBySlug(slug: string): Promise<AideDecisionEtape | null> {
  return safeReturnStrapiEntity(await getAideDecisionEtapes(`get-decision-by-slug-${slug}`, { slug: { eq: slug } }));
}

export async function getAideDecisionHistoryBySlug(
  slug?: string,
  includeCurrentStep = false,
): Promise<AideDecisionEtapeHistory[] | null> {
  if (!slug) {
    return null;
  }
  const apiResponse = await strapiTypedGraphQLCall(GET_AIDE_DECISION_ETAPE_HISTORY, {
    tag: `get-aide-decision-history-by-slug-${slug}`,
    variables: { status: getStrapiPublicationStatus(), slug },
  });
  const aideDecisionEtape = safeReturnStrapiEntity(apiResponse?.aideDecisionEtapes);
  return aideDecisionEtape ? getHistoryFromAideDecisionEtape(aideDecisionEtape, includeCurrentStep) : null;
}
