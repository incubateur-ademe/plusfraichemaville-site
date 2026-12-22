import Accordion from "@codegouvfr/react-dsfr/Accordion";
import CmsRichText from "@/src/components/common/CmsRichText";
import { RetourExperience } from "@/src/lib/strapi/types/api/retour-experience";

type Calendrier = NonNullable<RetourExperience["calendrier"]>[number];

export default function CalendrierRetourExperienceAccordion({
  etapes,
  className,
}: {
  etapes: Calendrier[];
  className?: string;
}) {
  return etapes.map((etape, index) => (
    <Accordion
      className={`${className}`}
      key={index}
      label={
        <div className="flex">
          <div className="w-44 flex-none">{etape.date}</div>
          <div className="flex-1">{etape.titre}</div>
        </div>
      }
    >
      <CmsRichText label={etape.description || ""} />
    </Accordion>
  ));
}
