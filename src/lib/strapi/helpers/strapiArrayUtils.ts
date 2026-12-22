import { APIResponseCollection } from "@/src/lib/strapi/types/strapi-custom-types";

type MaybeStrapiCollection<T> = APIResponseCollection<T | null | undefined> | null | undefined;

function removeIncompleteEntity<T extends { documentId: string }>(value: T | null | undefined): value is T {
  return !!value?.documentId;
}

export function safeReturnStrapiEntities<T extends { documentId: string }>(apiResponse: MaybeStrapiCollection<T>): T[] {
  return apiResponse?.filter(removeIncompleteEntity) || [];
}

export function safeReturnStrapiEntity<T extends { documentId: string }>(apiResponse: MaybeStrapiCollection<T>) {
  const notNullEntities = safeReturnStrapiEntities(apiResponse);
  return notNullEntities.length > 0 ? notNullEntities[0] : null;
}

// Le schéma GraphQL de Strapi déclare les éléments des listes comme nullables (`[Materiau]!`), alors qu'en pratique
// un élément `null` n'a pas d'intérêt pour le site. `strapiTypedGraphQLCall` retire ces `null` à l'exécution,
// et ce type reflète ce nettoyage sur les types générés par graphql-codegen.
export type WithoutNullListItems<T> = T extends (infer U)[]
  ? WithoutNullListItems<NonNullable<U>>[]
  : T extends object
    ? { [K in keyof T]: WithoutNullListItems<T[K]> }
    : T;

export function removeNullListItems<T>(value: T): WithoutNullListItems<T> {
  if (Array.isArray(value)) {
    return value
      .filter((item) => item !== null && item !== undefined)
      .map(removeNullListItems) as WithoutNullListItems<T>;
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, removeNullListItems(item)]),
    ) as WithoutNullListItems<T>;
  }
  return value as WithoutNullListItems<T>;
}

// Les champs JSON de Strapi (ex. `types_espace`) sont typés `unknown` : on n'en garde que les chaînes.
export const strapiJsonToStringArray = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
