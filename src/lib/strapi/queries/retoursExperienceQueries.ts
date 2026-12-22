"use server";

import { graphql } from "@/src/generated/strapi/gql";
import type { RetourExperienceFiltersInput } from "@/src/generated/strapi/graphql";
import { strapiTypedGraphQLCall } from "@/src/lib/strapi/strapiClient";
import {
  getStrapiPublicationStatus,
  getStrapiPublishedRelationFilter,
  getStrapiSolutionRetourExperienceFilter,
} from "@/src/lib/strapi/queries/commonStrapiFilters";
import { safeReturnStrapiEntities, safeReturnStrapiEntity } from "@/src/lib/strapi/helpers/strapiArrayUtils";
import {
  RetourExperience,
  RetourExperienceAquagir,
  RetourExperienceListData,
  RetourExperienceWithContacts,
  SearchableRetourExperienceData,
} from "@/src/lib/strapi/types/api/retour-experience";

// Après toute modification d'une requête de ce fichier : `pnpm run strapi:codegen`.
// Les fragments utilisés (`RetourExperienceCardInfo`, `ImageInfo`, …) sont définis dans `strapiFragments.ts`.
const GET_RETOURS_EXPERIENCE_COMPLETE = graphql(`
  query GetRetoursExperienceComplete(
    $status: PublicationStatus
    $filters: RetourExperienceFiltersInput
    $publishedRetourExperienceFilters: RetourExperienceFiltersInput
    $solutionRetourExperienceFilters: SolutionRetourExperienceFiltersInput
  ) {
    retourExperiences(status: $status, filters: $filters) {
      documentId
      publishedAt
      updatedAt
      titre
      description
      slug
      types_espaces
      region {
        code
      }
      image_principale {
        ...ImageInfo
      }
      citations {
        auteur
        texte
      }
      situation_avant {
        description
        image {
          ...ImageInfo
        }
      }
      situation_apres {
        description
        image {
          ...ImageInfo
        }
      }
      solution_retour_experiences(filters: $solutionRetourExperienceFilters) {
        documentId
        titre
        description
        image {
          ...ImageInfo
        }
        fiche_solution {
          ...FicheSolutionSmallCardInfo
        }
      }
      calendrier {
        id
        titre
        date
        description
      }
      financement
      difficultes
      partenaires
      ressources
      credits
      types_solutions
      echelle
      temporalite
      climat_actuel
      climat_futur
      cout
      porteur
      contact
      odds {
        numero
        description
      }
      retour_experiences(filters: $publishedRetourExperienceFilters) {
        ...RetourExperienceCardInfo
      }
    }
  }
`);

const GET_RETOURS_EXPERIENCE_LIST = graphql(`
  query GetRetoursExperienceList($status: PublicationStatus, $sort: [String]) {
    retourExperiences(status: $status, sort: $sort) {
      ...RetourExperienceCardInfo
      temporalite
      cout_euro
    }
  }
`);

const GET_SEARCHABLE_RETOURS_EXPERIENCE = graphql(`
  query GetSearchableRetoursExperience($status: PublicationStatus, $sort: [String]) {
    retourExperiences(status: $status, sort: $sort) {
      ...RetourExperienceCardInfo
      solution_retour_experiences {
        documentId
        titre
        description
        image {
          ...ImageInfo
        }
        fiche_solution {
          documentId
          titre
          description_courte
          types_espace
          type_solution
          aides_territoires_mots_cles
        }
      }
    }
  }
`);

const GET_RETOURS_EXPERIENCE_AQUAGIR = graphql(`
  query GetRetoursExperienceAquagir($status: PublicationStatus, $sort: [String]) {
    retourExperiences(status: $status, filters: { export_aquagir: { eq: true } }, sort: $sort) {
      documentId
      titre
      description
      slug
      location
      citations {
        auteur
        texte
      }
      situation_avant {
        description
      }
      situation_apres {
        description
      }
      solution_retour_experiences {
        documentId
        titre
        description
      }
      partenaires
      credits
      publishedAt
      image_principale {
        ...ImageInfo
      }
    }
  }
`);

const GET_RETOURS_EXPERIENCE_WITH_CONTACTS = graphql(`
  query GetRetoursExperienceWithContacts(
    $status: PublicationStatus
    $filters: RetourExperienceFiltersInput
    $sort: [String]
  ) {
    retourExperiences(status: $status, filters: $filters, sort: $sort) {
      documentId
      titre
      slug
      cout
      cout_euro
      location
      types_espaces
      contacts {
        id
        label
        email
        telephone
        site_internet
        type_de_contact
        sous_type_de_contact
      }
      region {
        code
      }
    }
  }
`);

export async function getRetourExperienceBySlug(slug: string): Promise<RetourExperience | null> {
  const apiResponse = await strapiTypedGraphQLCall(GET_RETOURS_EXPERIENCE_COMPLETE, {
    tag: `get-rex-by-slug-${slug}`,
    variables: {
      status: getStrapiPublicationStatus(),
      filters: { slug: { eq: slug } },
      publishedRetourExperienceFilters: getStrapiPublishedRelationFilter(),
      solutionRetourExperienceFilters: getStrapiSolutionRetourExperienceFilter(),
    },
  });
  return safeReturnStrapiEntity(apiResponse?.retourExperiences);
}

export async function getRetoursExperiences(): Promise<RetourExperienceListData[]> {
  const apiResponse = await strapiTypedGraphQLCall(GET_RETOURS_EXPERIENCE_LIST, {
    tag: "get-rex",
    variables: { status: getStrapiPublicationStatus(), sort: ["updatedAt:desc"] },
  });
  return safeReturnStrapiEntities(apiResponse?.retourExperiences);
}

export async function getSearchableRetoursExperiences(): Promise<SearchableRetourExperienceData[]> {
  const apiResponse = await strapiTypedGraphQLCall(GET_SEARCHABLE_RETOURS_EXPERIENCE, {
    tag: "get-searchable-rex",
    variables: { status: getStrapiPublicationStatus(), sort: ["updatedAt:desc"] },
  });
  return safeReturnStrapiEntities(apiResponse?.retourExperiences);
}

const getRetoursExperiencesWithContactsByFilters = async (tag: string, filters?: RetourExperienceFiltersInput) => {
  const apiResponse = await strapiTypedGraphQLCall(GET_RETOURS_EXPERIENCE_WITH_CONTACTS, {
    tag,
    variables: { status: getStrapiPublicationStatus(), filters, sort: ["updatedAt:desc"] },
  });
  return safeReturnStrapiEntities(apiResponse?.retourExperiences);
};

export async function getRetoursExperiencesWithContacts(): Promise<RetourExperienceWithContacts[]> {
  return getRetoursExperiencesWithContactsByFilters("get-rex-with-contacts");
}

export async function getRetoursExperiencesWithContactsById(id: string): Promise<RetourExperienceWithContacts | null> {
  const retoursExperience = await getRetoursExperiencesWithContactsByFilters(`get-rex-with-contacts-${id}`, {
    documentId: { eq: id },
  });
  return retoursExperience[0] ?? null;
}

export async function getAquagirRetoursExperiences(): Promise<RetourExperienceAquagir[]> {
  const apiResponse = await strapiTypedGraphQLCall(GET_RETOURS_EXPERIENCE_AQUAGIR, {
    tag: "get-rex-aquagir",
    variables: { status: getStrapiPublicationStatus(), sort: ["rank:asc"] },
  });
  return safeReturnStrapiEntities(apiResponse?.retourExperiences);
}
