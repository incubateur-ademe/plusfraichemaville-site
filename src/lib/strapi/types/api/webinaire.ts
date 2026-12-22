// Type dérivé de la requête générée par graphql-codegen (voir `src/lib/strapi/queries/webinaires-queries.ts`).
// Ne pas écrire ce type à la main : il suit automatiquement les champs demandés dans la requête.
import type { GetAllWebinairesQuery } from "@/src/generated/strapi/graphql";

export type Webinaire = NonNullable<GetAllWebinairesQuery["webinaires"][number]>;
