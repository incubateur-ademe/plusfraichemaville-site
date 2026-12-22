// Type dérivé de la requête générée par graphql-codegen (voir `src/lib/strapi/queries/webinaires-queries.ts`).
// Ne pas écrire ce type à la main : il suit automatiquement les champs demandés dans la requête.
import type { GetAllWebinairesQuery } from "@/src/generated/strapi/graphql";
import type { WithoutNullListItems } from "@/src/lib/strapi/helpers/strapiArrayUtils";

export type Webinaire = WithoutNullListItems<NonNullable<GetAllWebinairesQuery["webinaires"][number]>>;
