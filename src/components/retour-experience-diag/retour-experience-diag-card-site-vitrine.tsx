import Image from "next/image";
import clsx from "clsx";
import Card from "@codegouvfr/react-dsfr/Card";
import Tag from "@codegouvfr/react-dsfr/Tag";
import { RetourExperienceDiagnosticCardFields } from "@/src/lib/strapi/types/api/retour-experience-diagnostic";
import { getStrapiImageUrl, STRAPI_IMAGE_KEY_SIZE } from "@/src/lib/strapi/strapiClient";
import { PFMV_ROUTES } from "@/src/helpers/routes";
import { DiagnosticBadge } from "@/src/components/fiche-diagnostic/diagnostic-badge";

type RetourExperienceDiagCardSiteVitrineProps = {
  rex?: RetourExperienceDiagnosticCardFields;
  className?: string;
};

export const RetourExperienceDiagCardSiteVitrine = ({ rex, className }: RetourExperienceDiagCardSiteVitrineProps) => {
  if (!rex) return null;

  const { titre, image_principale, lieu, slug } = rex;

  return (
    <Card
      className={clsx("w-[17.5rem]", className)}
      badge={<DiagnosticBadge />}
      size="small"
      enlargeLink
      title={titre}
      titleAs="h2"
      linkProps={{ href: PFMV_ROUTES.RETOUR_EXPERIENCE_DIAGNOSTIC(slug) }}
      start={
        <Tag small iconId="ri-map-pin-2-fill" className="before:mb-1">
          {lieu}
        </Tag>
      }
      endDetail="Lire le retour d’expérience"
      imageComponent={
        <Image
          src={getStrapiImageUrl(image_principale, STRAPI_IMAGE_KEY_SIZE.medium)}
          alt=""
          width={462}
          height={267}
          className="h-auto w-full object-cover"
          unoptimized
        />
      }
    />
  );
};
