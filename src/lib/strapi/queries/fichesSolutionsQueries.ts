"use server";

import { graphql } from "@/src/generated/strapi/gql";
import type { FicheSolutionFiltersInput } from "@/src/generated/strapi/graphql";
import { strapiTypedGraphQLCall } from "@/src/lib/strapi/strapiClient";
import {
  getStrapiPublicationStatus,
  getStrapiPublishedRelationFilter,
  getStrapiSolutionRetourExperienceFilter,
} from "@/src/lib/strapi/queries/commonStrapiFilters";
import { safeReturnStrapiEntities, safeReturnStrapiEntity } from "@/src/lib/strapi/helpers/strapiArrayUtils";
import {
  FicheSolution,
  FicheSolutionCardData,
  FicheSolutionCardWithCobeneficesData,
} from "@/src/lib/strapi/types/api/fiche-solution";
import { isEmpty } from "@/src/helpers/listUtils";

// Après toute modification d'une requête de ce fichier : `pnpm run strapi:codegen`.
// Les fragments utilisés (`FicheSolutionCardInfo`, `ImageInfo`, …) sont définis dans `strapiFragments.ts`.
const GET_FICHES_SOLUTIONS_COMPLETE = graphql(`
  query GetFichesSolutionsComplete(
    $status: PublicationStatus
    $filters: FicheSolutionFiltersInput
    $publishedFicheSolutionFilters: FicheSolutionFiltersInput
    $solutionRetourExperienceFilters: SolutionRetourExperienceFiltersInput
  ) {
    ficheSolutions(status: $status, filters: $filters) {
      ...FicheSolutionCardInfo
      description
      description_estimation
      en_savoir_plus
      cobenefices {
        documentId
        icone
        description
      }
      contexte_titre
      contexte_description
      rafraichissement_attendu_description
      solution_retour_experiences(filters: $solutionRetourExperienceFilters) {
        retour_experience {
          ...RetourExperienceCardInfo
        }
      }
      fiches_solutions_complementaires(filters: $publishedFicheSolutionFilters) {
        ...FicheSolutionCardInfo
      }
      credits
      materiaux {
        documentId
        titre
        image {
          ...ImageInfo
        }
        description
        cout_maximum_fourniture
        cout_minimum_fourniture
        cout_minimum_entretien
        cout_maximum_entretien
        cout_unite
      }
      cout_minimum_entretien
      cout_maximum_entretien
      cout_entretien_unite
      cout_entretien_description
      etapes_diagnostic {
        id
        titre
        description
      }
      etapes_mise_en_oeuvre {
        id
        titre
        description
      }
      etapes_entretien {
        id
        titre
        description
      }
      point_vigilance
      oups {
        id
        description
        titre
        solutions_reparatrices(filters: $publishedFicheSolutionFilters) {
          ...FicheSolutionCardInfo
        }
      }
      updatedAt
      publishedAt
    }
  }
`);

const GET_FICHES_SOLUTIONS_CARD = graphql(`
  query GetFichesSolutionsCard($status: PublicationStatus, $filters: FicheSolutionFiltersInput, $sort: [String]) {
    ficheSolutions(status: $status, filters: $filters, sort: $sort) {
      ...FicheSolutionCardInfo
    }
  }
`);

const GET_FICHES_SOLUTIONS_CARD_WITH_COBENEFICES = graphql(`
  query GetFichesSolutionsCardWithCobenefices($status: PublicationStatus, $sort: [String]) {
    ficheSolutions(status: $status, sort: $sort) {
      ...FicheSolutionCardInfo
      cobenefices {
        documentId
        icone
        description
      }
    }
  }
`);

const getFichesSolutionsComplete = async (filters: FicheSolutionFiltersInput, tag: string) => {
  const apiResponse = await strapiTypedGraphQLCall(GET_FICHES_SOLUTIONS_COMPLETE, {
    tag,
    variables: {
      status: getStrapiPublicationStatus(),
      filters,
      publishedFicheSolutionFilters: getStrapiPublishedRelationFilter(),
      solutionRetourExperienceFilters: getStrapiSolutionRetourExperienceFilter(),
    },
  });
  return apiResponse?.ficheSolutions;
};

export async function getFicheSolutionBySlug(slug: string): Promise<FicheSolution | null> {
  return safeReturnStrapiEntity(await getFichesSolutionsComplete({ slug: { eq: slug } }, `get-fiche-solution-${slug}`));
}

export async function getAllFichesSolutions(): Promise<FicheSolutionCardData[]> {
  const apiResponse = await strapiTypedGraphQLCall(GET_FICHES_SOLUTIONS_CARD, {
    tag: "get-all-fiches-solution",
    variables: { status: getStrapiPublicationStatus(), sort: ["updatedAt:desc"] },
  });
  return safeReturnStrapiEntities(apiResponse?.ficheSolutions);
}

export async function getAllFichesSolutionsWithCobenefices(): Promise<FicheSolutionCardWithCobeneficesData[]> {
  const apiResponse = await strapiTypedGraphQLCall(GET_FICHES_SOLUTIONS_CARD_WITH_COBENEFICES, {
    tag: "get-all-fiches-solution-cobenefices",
    variables: { status: getStrapiPublicationStatus(), sort: ["updatedAt:desc"] },
  });
  return safeReturnStrapiEntities(apiResponse?.ficheSolutions);
}

export async function getFicheSolutionByIds(ficheSolutionIds: string[]): Promise<FicheSolutionCardData[]> {
  if (isEmpty(ficheSolutionIds)) return [];
  const apiResponse = await strapiTypedGraphQLCall(GET_FICHES_SOLUTIONS_CARD, {
    tag: `get-fiche-solution-by-ids-${ficheSolutionIds.map((id) => id.substring(0, 5)).join("-")}`,
    variables: { status: getStrapiPublicationStatus(), filters: { documentId: { in: ficheSolutionIds } } },
  });
  return safeReturnStrapiEntities(apiResponse?.ficheSolutions);
}

export async function getFicheSolutionByIdsComplete(ficheSolutionIds: string[]): Promise<FicheSolution[]> {
  return safeReturnStrapiEntities(
    await getFichesSolutionsComplete(
      { documentId: { in: ficheSolutionIds } },
      `get-fiche-solution-by-ids-complete-${ficheSolutionIds.map((id) => id.substring(0, 5)).join("-")}`,
    ),
  );
}
