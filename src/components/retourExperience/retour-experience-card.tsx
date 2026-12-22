"use client";

import Image from "next/image";
import Card from "@codegouvfr/react-dsfr/Card";
import Tag from "@codegouvfr/react-dsfr/Tag";
import { getRegionLabelFromCode } from "@/src/helpers/regions";
import { getStrapiImageUrl, STRAPI_IMAGE_KEY_SIZE } from "@/src/lib/strapi/strapiClient";
import { getClimatLabelFromCode } from "@/src/helpers/retourExperience/climatRetourExperience";
import { PFMV_ROUTES } from "@/src/helpers/routes";
import { useParams } from "next/navigation";
import { RetourExperienceCardData } from "@/src/lib/strapi/types/api/retour-experience";
import clsx from "clsx";
import { SolutionBadge } from "@/src/components/ficheSolution/solution-badge";

export type RexInHome = Pick<
  RetourExperienceCardData,
  "slug" | "climat_actuel" | "climat_futur" | "titre" | "region"
> & {
  image_principale: string;
};

export default function RetourExperienceCard({
  retourExperience,
  titleHeadingLevel = "h3",
  className,
}: {
  retourExperience: RetourExperienceCardData | RexInHome;
  titleHeadingLevel?: "h2" | "h3" | "h4" | "h5" | "h6";
  className?: string;
}) {
  const { projetId } = useParams();
  const url = projetId
    ? PFMV_ROUTES.ESPACE_PROJET_FICHES_SOLUTIONS_REX(+projetId, retourExperience.slug)
    : PFMV_ROUTES.RETOUR_EXPERIENCE_PROJET(retourExperience.slug);

  const isStaticImage = typeof retourExperience.image_principale === "string";
  const imageUrl =
    typeof retourExperience.image_principale === "string"
      ? retourExperience.image_principale
      : getStrapiImageUrl(retourExperience.image_principale, STRAPI_IMAGE_KEY_SIZE.medium);

  return (
    <Card
      className={clsx("h-full w-[17.5rem]", className)}
      badge={<SolutionBadge />}
      title={retourExperience.titre}
      titleAs={titleHeadingLevel}
      size="small"
      start={
        <Tag iconId="ri-map-pin-2-fill" className="before:mb-1">
          {getRegionLabelFromCode(retourExperience.region?.code)}
        </Tag>
      }
      desc={
        <>
          Climat actuel : {getClimatLabelFromCode(retourExperience.climat_actuel)}
          <br />
          Climat futur : {getClimatLabelFromCode(retourExperience.climat_futur)}
        </>
      }
      endDetail="Lire le retour d'expérience"
      imageComponent={
        <Image
          src={imageUrl}
          alt=""
          width={450}
          height={300}
          className="h-40 w-full object-cover"
          unoptimized={!isStaticImage}
        />
      }
      enlargeLink
      linkProps={{ href: url, prefetch: false }}
    />
  );
}
