import { captureError, customCaptureException } from "@/src/lib/sentry/sentryCustomMessage";
import { StrapiImage } from "@/src/lib/strapi/types/common/strapi-image";
import { removeNullListItems, WithoutNullListItems } from "@/src/lib/strapi/helpers/strapiArrayUtils";
import { customRevalidateTag } from "@/src/helpers/revalidate-tag-call";
import type { TypedDocumentString } from "@/src/generated/strapi/graphql";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "";
const STRAPI_TOKEN = process.env.STRAPI_TOKEN || "";

export const SCALEWAY_S3_URL = "pfmv-cms-prod.s3.fr-par.scw.cloud";
export const SCALEWAY_CDN_URL = "cdn.plusfraichemaville.fr";

export const STRAPI_IMAGE_KEY_SIZE = {
  large: "large",
  medium: "medium",
  small: "small",
} as const;
export type STRAPI_IMAGE_KEY_SIZE_TYPE = (typeof STRAPI_IMAGE_KEY_SIZE)[keyof typeof STRAPI_IMAGE_KEY_SIZE];

// `formats` est un champ JSON côté Strapi : on vérifie sa forme avant d'utiliser l'URL du format demandé.
const getStrapiImageFormatUrl = (formats: unknown, sizeKey: STRAPI_IMAGE_KEY_SIZE_TYPE): string | undefined => {
  if (!formats || typeof formats !== "object" || !(sizeKey in formats)) {
    return undefined;
  }
  const format: unknown = (formats as Record<string, unknown>)[sizeKey];
  return format && typeof format === "object" && "url" in format && typeof format.url === "string"
    ? format.url
    : undefined;
};

export const getStrapiImageUrl = (image?: StrapiImage | null, sizeKey?: STRAPI_IMAGE_KEY_SIZE_TYPE) => {
  if (!image?.url) {
    return "/images/placeholder.svg";
  }
  const formatUrl = sizeKey && getStrapiImageFormatUrl(image.formats, sizeKey);
  return (formatUrl || image.url).replace(SCALEWAY_S3_URL, SCALEWAY_CDN_URL);
};

type StrapiGraphQLCallConfig = {
  variables?: any;
  signal?: AbortSignal;
  tag: string;
};

type StrapiTypedGraphQLCallConfig<TVariables> = Omit<StrapiGraphQLCallConfig, "variables"> & {
  variables?: TVariables;
};

// Version typée de `strapiGraphQLCall` pour les documents générés par graphql-codegen (`pnpm run strapi:codegen`).
// Les éléments `null` des listes sont retirés de la réponse (voir `WithoutNullListItems`).
export const strapiTypedGraphQLCall = async <TResult, TVariables>(
  document: TypedDocumentString<TResult, TVariables>,
  config: StrapiTypedGraphQLCallConfig<TVariables>,
): Promise<WithoutNullListItems<TResult> | undefined> => {
  // Si une requête est modifiée sans relancer le codegen, `graphql(...)` ne la trouve pas et renvoie `{}`.
  if (!(document instanceof String)) {
    captureError(`Strapi query not found in generated documents, run \`pnpm run strapi:codegen\`. Tag: ${config.tag}.`);
    return undefined;
  }
  const response = (await strapiGraphQLCall(document.toString(), config)) as TResult | undefined;
  return response === undefined ? undefined : removeNullListItems(response);
};

export const strapiGraphQLCall = async (query: string, config: StrapiGraphQLCallConfig) => {
  const defaultTag = "strapi";
  const tags = [defaultTag, config.tag];

  try {
    const response = await fetch(STRAPI_URL + "/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${STRAPI_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: query,
        variables: config?.variables,
      }),
      signal: config?.signal,
      next: { revalidate: +(process.env.CMS_CACHE_TTL || 0) || 1, tags },
    });

    const res = await response.json();

    if (res?.errors) {
      captureError(`Some Strapi error occurred. Tags: ${tags.join(", ")}.`, res?.errors);
      await customRevalidateTag(config.tag);
    }

    return res?.data;
  } catch (err) {
    customCaptureException(`Caught exception while calling Strapi. Tags: ${tags.join(", ")}.`, err);
    await customRevalidateTag(config.tag);
  }
};
