import Image from "next/image";
import Card from "@codegouvfr/react-dsfr/Card";
import CmsRichText from "@/src/components/common/CmsRichText";
import { getStrapiImageUrl, STRAPI_IMAGE_KEY_SIZE } from "@/src/lib/strapi/strapiClient";
import { RetourExperience } from "@/src/lib/strapi/types/api/retour-experience";

type Situation = NonNullable<RetourExperience["situation_avant"]>;

export default function SituationRetourExperienceCard({
  situation,
  titre,
  className,
}: {
  situation?: Situation | null;
  titre: string;
  className?: string;
}) {
  if (!situation) {
    return null;
  }
  return (
    <Card
      className={className}
      title={titre}
      titleAs="h2"
      end={<CmsRichText label={situation.description} />}
      imageComponent={
        <Image
          width={600}
          height={300}
          className="h-52 w-full object-cover"
          src={getStrapiImageUrl(situation.image, STRAPI_IMAGE_KEY_SIZE.medium)}
          alt={titre}
          unoptimized
        />
      }
    />
  );
}
