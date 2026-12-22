import type { ImageInfoFragment } from "@/src/generated/strapi/graphql";

// Image Strapi telle que récupérée par le fragment `ImageInfo` (voir `strapiFragments.ts`).
// Le type `Media` des requêtes non typées est compatible avec ce type.
export type StrapiImage = Pick<ImageInfoFragment, "url"> & Partial<Pick<ImageInfoFragment, "formats" | "caption">>;
