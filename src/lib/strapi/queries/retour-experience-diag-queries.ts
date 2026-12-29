"use server";

import { graphql } from "@/src/generated/strapi/gql";
import { strapiTypedGraphQLCall } from "@/src/lib/strapi/strapiClient";
import { safeReturnStrapiEntities, safeReturnStrapiEntity } from "@/src/lib/strapi/helpers/strapiArrayUtils";
import {
  getStrapiPublicationStatus,
  getStrapiPublishedRelationFilter,
} from "@/src/lib/strapi/queries/commonStrapiFilters";
import {
  RetourExperienceDiagnostic,
  RetourExperienceDiagnosticCardData,
  RetourExperienceDiagnosticListData,
  RetourExperienceDiagnosticStory,
} from "@/src/lib/strapi/types/api/retour-experience-diagnostic";

// Après toute modification d'une requête de ce fichier : `pnpm run strapi:codegen`.
// Les fragments utilisés (`ImageInfo`, `ContactInfo`, `RetourExperienceDiagnosticCardInfo`)
// sont définis dans `strapiFragments.ts`.
const GET_RETOURS_EXPERIENCE_DIAG_STORY = graphql(`
  query GetRetoursExperienceDiagStory($status: PublicationStatus, $slugs: [String]) {
    retourExperienceDiagnostics(status: $status, filters: { slug: { in: $slugs } }) {
      documentId
      titre
      lieu
      slug
      image_principale {
        ...ImageInfo
      }
    }
  }
`);

const GET_RETOURS_EXPERIENCE_DIAG_LIST = graphql(`
  query GetRetoursExperienceDiagList($status: PublicationStatus, $sort: [String]) {
    retourExperienceDiagnostics(status: $status, sort: $sort) {
      documentId
      titre
      lieu
      slug
      image_principale {
        ...ImageInfo
      }
      lien_rex_diagnostics {
        documentId
        description
        fiche_diagnostic {
          documentId
          titre
          nom_scientifique
          image_icone {
            ...ImageInfo
          }
        }
      }
    }
  }
`);

const GET_RETOURS_EXPERIENCE_DIAG_LIST_WITH_CONTACTS = graphql(`
  query GetRetoursExperienceDiagListWithContacts($status: PublicationStatus, $sort: [String]) {
    retourExperienceDiagnostics(status: $status, sort: $sort) {
      ...RetourExperienceDiagnosticCardInfo
    }
  }
`);

// Les REX liés contiennent leurs contacts : à retirer avec `removeContactsFromRexDiag` sur le site vitrine.
const GET_RETOURS_EXPERIENCE_DIAG_COMPLETE = graphql(`
  query GetRetoursExperienceDiagComplete(
    $status: PublicationStatus
    $slug: String
    $publishedRetourExperienceDiagnosticFilters: RetourExperienceDiagnosticFiltersInput
  ) {
    retourExperienceDiagnostics(status: $status, filters: { slug: { eq: $slug } }) {
      documentId
      publishedAt
      updatedAt
      titre
      lieu
      description
      slug
      image_principale {
        ...ImageInfo
      }
      citations {
        auteur
        texte
      }
      collectivite_info
      climat_actuel
      climat_futur
      annee_realisation
      cout_description
      financements
      besoin
      resultats
      resultats_images {
        image {
          ...ImageInfo
        }
        caption
      }
      points_vigilance
      apres
      lien_rex_diagnostics {
        documentId
        description
        fiche_diagnostic {
          documentId
          titre
          nom_scientifique
          echelle_thermique
          delai_min
          delai_max
          cout_min
          cout_max
          slug
          image_icone {
            ...ImageInfo
          }
        }
      }
      contacts {
        ...ContactInfo
      }
      credits
      guide_pdf {
        ...ImageInfo
      }
      retour_experience_diagnostics(filters: $publishedRetourExperienceDiagnosticFilters) {
        ...RetourExperienceDiagnosticCardInfo
      }
    }
  }
`);

export async function getRetoursExperiencesDiag(): Promise<RetourExperienceDiagnosticListData[]> {
  const apiResponse = await strapiTypedGraphQLCall(GET_RETOURS_EXPERIENCE_DIAG_LIST, {
    tag: "get-rex-diag",
    variables: { status: getStrapiPublicationStatus(), sort: ["updatedAt:desc"] },
  });
  return safeReturnStrapiEntities(apiResponse?.retourExperienceDiagnostics);
}

// Contient les contacts des collectivités et prestataires : à n'utiliser que dans l'espace projet.
export async function getRetoursExperiencesDiagWithContacts(): Promise<RetourExperienceDiagnosticCardData[]> {
  const apiResponse = await strapiTypedGraphQLCall(GET_RETOURS_EXPERIENCE_DIAG_LIST_WITH_CONTACTS, {
    tag: "get-rex-diag-with-contacts",
    variables: { status: getStrapiPublicationStatus(), sort: ["updatedAt:desc"] },
  });
  return safeReturnStrapiEntities(apiResponse?.retourExperienceDiagnostics);
}

export const getRetourExperienceDiagBySlug = async (slug: string): Promise<RetourExperienceDiagnostic | null> => {
  const apiResponse = await strapiTypedGraphQLCall(GET_RETOURS_EXPERIENCE_DIAG_COMPLETE, {
    tag: `get-rex-diag-by-slug-${slug}`,
    variables: {
      status: getStrapiPublicationStatus(),
      slug,
      publishedRetourExperienceDiagnosticFilters: getStrapiPublishedRelationFilter(),
    },
  });
  return safeReturnStrapiEntity(apiResponse?.retourExperienceDiagnostics);
};

export async function getRetourExperienceDiagStoriesBySlugs(
  rexDiagSlugs: string[],
): Promise<RetourExperienceDiagnosticStory[]> {
  const apiResponse = await strapiTypedGraphQLCall(GET_RETOURS_EXPERIENCE_DIAG_STORY, {
    tag: `get-rex-diag-stories-${rexDiagSlugs.join("-")}`,
    variables: { status: getStrapiPublicationStatus(), slugs: rexDiagSlugs },
  });
  return safeReturnStrapiEntities(apiResponse?.retourExperienceDiagnostics);
}
