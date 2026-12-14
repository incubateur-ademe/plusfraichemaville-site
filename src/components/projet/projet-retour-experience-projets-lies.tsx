import RetourExperienceCard from "@/src/components/retourExperience/retour-experience-card";
import { GenericLink } from "@/src/components/common/generic-links/generic-link";
import { RetourExperience } from "@/src/lib/strapi/types/api/retour-experience";
import { isEmpty } from "@/src/helpers/listUtils";
import clsx from "clsx";

type ProjetRetourExperienceProjetsLiesProps = {
  retourExperiences: RetourExperience["retour_experiences"];
};

export const ProjetRetourExperienceProjetsLies = ({ retourExperiences }: ProjetRetourExperienceProjetsLiesProps) => {
  if (!retourExperiences || isEmpty(retourExperiences)) {
    return null;
  }

  return (
    <div className="fr-container flex flex-col items-center">
      <h2 className="fr-h2 fr-mb-6w">Découvrir d{"'"}autres projets réalisés</h2>
      <ul
        className={clsx(
          "m-0 flex w-full list-none flex-row gap-6 overflow-x-auto p-1 !pl-0",
          "pb-4 [justify-content:safe_center]",
        )}
      >
        {retourExperiences.map((rex) => (
          <li key={rex.documentId}>
            <RetourExperienceCard retourExperience={rex} />
          </li>
        ))}
      </ul>
      <div className="mt-6 text-center">
        <GenericLink page="retoursExperience" className="fr-btn">
          Voir plus de projets réalisés
        </GenericLink>
      </div>
    </div>
  );
};
