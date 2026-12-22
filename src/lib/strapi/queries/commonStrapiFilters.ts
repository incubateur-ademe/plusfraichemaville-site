import { StrapiImage } from "@/src/lib/strapi/types/common/strapi-image";
import { AideDecisionEtape } from "@/src/lib/strapi/types/api/aide-decision-etape";

const strapiShowStatuses = process.env.STRAPI_SHOW_STATUSES || "LIVE";
// Strapi v5 replaced the GraphQL `publicationState: LIVE | PREVIEW` argument with `status: PUBLISHED | DRAFT`.
// `status: DRAFT` returns the draft version of every document (published or not), which is the closest
// equivalent to the old `PREVIEW` behaviour.
const strapiStatus = strapiShowStatuses === "LIVE" ? "PUBLISHED" : "DRAFT";

// Helpers pour les requêtes typées (graphql-codegen), qui passent statut et filtres en variables GraphQL.
export const getStrapiPublicationStatus = () => strapiStatus;

// Les champs relationnels n'acceptent pas l'argument `status` (seule la requête racine l'accepte) :
// on ne garde que les entités publiées avec un filtre sur `publishedAt`. En mode brouillon, pas de filtre.
export const getStrapiPublishedRelationFilter = () =>
  strapiShowStatuses === "LIVE" ? { publishedAt: { notNull: true } } : undefined;

// Ne garde que les liens solution / retour d'expérience dont les deux côtés sont publiés.
export const getStrapiSolutionRetourExperienceFilter = () =>
  strapiShowStatuses === "LIVE"
    ? {
        and: [
          { fiche_solution: { publishedAt: { notNull: true } } },
          { retour_experience: { publishedAt: { notNull: true } } },
        ],
      }
    : undefined;

// Ne garde que les liens fiche diagnostic / REX diagnostic dont les deux côtés sont publiés.
export const getStrapiLienRexDiagnosticFilter = () =>
  strapiShowStatuses === "LIVE"
    ? {
        and: [
          { fiche_diagnostic: { publishedAt: { notNull: true } } },
          { retour_experience_diagnostic: { publishedAt: { notNull: true } } },
        ],
      }
    : undefined;

export class AideDecisionEtapeHistory {
  label: string;
  slug: string;
  image: StrapiImage | null | undefined;

  constructor(label: string, slug: string, image?: StrapiImage | null) {
    this.label = label;
    this.image = image;
    this.slug = slug;
  }
}

export type AideDecisionStepData = {
  etape: AideDecisionEtape | null;
  historique: AideDecisionEtapeHistory[] | null;
};
