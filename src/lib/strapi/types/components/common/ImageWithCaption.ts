import { StrapiImage } from "@/src/lib/strapi/types/common/strapi-image";

// Composant Strapi `common.image-with-caption`, tel que demandé dans les requêtes.
export type ImageWithCaption = { caption?: string | null; image: StrapiImage };
