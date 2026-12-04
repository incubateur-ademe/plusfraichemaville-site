import Image from "next/image";
import CmsRichText from "@/src/components/common/CmsRichText";
import FicheSolutionCard from "@/src/components/ficheSolution/fiche-solution-card";
import { GenericLink } from "@/src/components/common/generic-links/generic-link";
import { getStrapiImageUrl, STRAPI_IMAGE_KEY_SIZE } from "@/src/lib/strapi/strapiClient";
import { SolutionRetourExperience } from "@/src/lib/strapi/types/api/solution-retour-experience";
import { isEmpty } from "@/src/helpers/listUtils";

type SolutionsRetourExperienceProps = {
  solutions: SolutionRetourExperience[];
  isModal?: boolean;
  className?: string;
};

export const SolutionsRetourExperience = ({ solutions, isModal, className }: SolutionsRetourExperienceProps) => {
  if (isEmpty(solutions)) {
    return null;
  }

  return (
    <div className="fr-container px-6 py-10 md:py-14">
      <h2 className="fr-h3 mb-12 text-center">
        {solutions.length === 1
          ? "La solution réalisée pour ce projet"
          : `Les ${solutions.length} solutions réalisées pour ce projet`}
      </h2>
      <ul className="m-0 flex list-none flex-col gap-12 p-0">
        {solutions.map((solution) => (
          <li key={solution.documentId} className="flex flex-col gap-6 p-0 md:flex-row md:items-center">
            <div className="flex shrink-0 gap-5 self-center md:self-stretch">
              {solution.image && (
                <div className="relative hidden w-44 md:block">
                  <Image
                    fill
                    sizes="9rem"
                    className="object-cover"
                    src={getStrapiImageUrl(solution.image, STRAPI_IMAGE_KEY_SIZE.medium)}
                    alt=""
                    unoptimized
                  />
                </div>
              )}
              {!isModal && solution.fiche_solution && (
                <FicheSolutionCard
                  ficheSolution={solution.fiche_solution}
                  titleHeadingLevel="h3"
                  displayAllInfos={false}
                />
              )}
            </div>
            <CmsRichText label={solution.description || ""} className="grow md:ml-6" />
          </li>
        ))}
      </ul>
      <div className="mt-12 text-center">
        <GenericLink page="fichesSolution" className="fr-btn">
          Voir plus de solutions
        </GenericLink>
      </div>
    </div>
  );
};
