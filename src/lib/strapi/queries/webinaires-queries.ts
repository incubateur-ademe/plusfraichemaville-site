"use server";

import { graphql } from "@/src/generated/strapi/gql";
import { strapiTypedGraphQLCall } from "@/src/lib/strapi/strapiClient";
import { safeReturnStrapiEntities } from "@/src/lib/strapi/helpers/strapiArrayUtils";
import { getStrapiPublicationStatus } from "@/src/lib/strapi/queries/commonStrapiFilters";
import { Webinaire } from "@/src/lib/strapi/types/api/webinaire";

// Après toute modification d'une requête de ce fichier : `pnpm run strapi:codegen`.
const GET_ALL_WEBINAIRES = graphql(`
  query GetAllWebinaires($status: PublicationStatus) {
    webinaires(status: $status, sort: "jour_evenement:asc") {
      documentId
      titre
      description
      lien_inscription
      jour_evenement
      heure_debut
      heure_fin
      lien_replay
      lien_btn_secondaire
      label_btn_secondaire
    }
  }
`);

export async function getAllWebinaires(): Promise<Webinaire[]> {
  const apiResponse = await strapiTypedGraphQLCall(GET_ALL_WEBINAIRES, {
    tag: "webinaires",
    variables: { status: getStrapiPublicationStatus() },
  });

  return safeReturnStrapiEntities(apiResponse?.webinaires);
}
