import RetourExperienceCard from "@/src/components/retourExperience/retour-experience-card";
import { GenericLink } from "@/src/components/common/generic-links/generic-link";
import { SolutionRetourExperience } from "@/src/lib/strapi/types/api/solution-retour-experience";
import { RetourExperience } from "@/src/lib/strapi/types/api/retour-experience";

type FicheSolutionProjetsRealisesProps = {
  solutionRetourExperiences?: SolutionRetourExperience[];
};

export const FicheSolutionProjetsRealises = ({ solutionRetourExperiences }: FicheSolutionProjetsRealisesProps) => {
  const uniqueRetourExperienceList =
    solutionRetourExperiences?.reduce((accumulator, rex) => {
      if (!accumulator.find((item) => item.retour_experience?.documentId === rex.retour_experience?.documentId)) {
        accumulator.push(rex);
      }
      return accumulator;
    }, [] as SolutionRetourExperience[]) || [];

  if (uniqueRetourExperienceList.length === 0) {
    return null;
  }

  return (
    <div className="fr-container flex flex-col items-center">
      <hgroup className="text-center">
        <h2 className="fr-h2">
          {uniqueRetourExperienceList.length > 1
            ? `Découvrir les ${uniqueRetourExperienceList.length} projets réalisés liés`
            : "Découvrir le projet réalisé lié"}
        </h2>
        <p className="fr-text--xl">
          Consultez les retours d’expériences de collectivités qui ont mis en place cette solution
        </p>
      </hgroup>

      <ul className="m-0 flex w-full list-none flex-row gap-6 overflow-x-auto p-1 pb-4 [justify-content:safe_center]">
        {uniqueRetourExperienceList.map((rex) => (
          <li key={rex.retour_experience?.documentId} className="flex-none p-0">
            <RetourExperienceCard retourExperience={rex.retour_experience as RetourExperience} />
          </li>
        ))}
      </ul>
      <GenericLink page="retoursExperience" className="fr-btn mt-6">
        Voir plus de projets réalisés
      </GenericLink>
    </div>
  );
};
