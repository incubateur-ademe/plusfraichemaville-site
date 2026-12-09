import CmsRichText from "@/src/components/common/CmsRichText";
import FicheSolutionCard from "@/src/components/ficheSolution/fiche-solution-card";
import { GenericLink } from "@/src/components/common/generic-links/generic-link";
import { SolutionRetourExperience } from "@/src/lib/strapi/types/api/solution-retour-experience";
import { isEmpty } from "@/src/helpers/listUtils";
import clsx from "clsx";

type SolutionsRetourExperienceProps = {
  solutions: SolutionRetourExperience[];
  isModal?: boolean;
  className?: string;
};

export const SolutionsRetourExperience = ({
  solutions: allSolutions,
  isModal,
  className,
}: SolutionsRetourExperienceProps) => {
  const solutions = allSolutions.filter((solution) => !!solution.fiche_solution);
  if (isEmpty(solutions)) {
    return null;
  }

  return (
    <div className={clsx("fr-container py-10 md:py-14", className)}>
      <h2 className="fr-h3 mb-12 text-center">
        {solutions.length === 1
          ? "La solution réalisée pour ce projet"
          : `Les ${solutions.length} solutions réalisées pour ce projet`}
      </h2>
      <ul className="m-0 flex list-none flex-col divide-y !p-0 md:gap-12 md:divide-y-0">
        {solutions.map((solution) => (
          <li
            key={solution.documentId}
            className="flex flex-col gap-6 px-0 pb-2 pt-6 first:pt-0 last:pb-0 md:flex-row md:items-center md:py-0"
          >
            <div className="flex shrink-0 gap-5">
              {!isModal && solution.fiche_solution && (
                <FicheSolutionCard
                  ficheSolution={solution.fiche_solution}
                  titleHeadingLevel="h3"
                  displayAllInfos={false}
                />
              )}
            </div>
            <hgroup>
              <h3 className="fr-h4">{solution.titre}</h3>
              <CmsRichText label={solution.description || ""} className="grow" />
            </hgroup>
          </li>
        ))}
      </ul>
      {!isModal && (
        <div className="mt-12 text-center">
          <GenericLink page="fichesSolution" className="fr-btn">
            Voir plus de solutions
          </GenericLink>
        </div>
      )}
    </div>
  );
};
