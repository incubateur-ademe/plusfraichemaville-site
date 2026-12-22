import FicheSolutionCard from "@/src/components/ficheSolution/fiche-solution-card";
import { GenericLink } from "@/src/components/common/generic-links/generic-link";
import { FicheSolutionCardData } from "@/src/lib/strapi/types/api/fiche-solution";
import clsx from "clsx";

type FicheSolutionSolutionsComplementairesProps = {
  fichesSolutionsComplementaires?: FicheSolutionCardData[];
};

export const FicheSolutionSolutionsComplementaires = ({
  fichesSolutionsComplementaires,
}: FicheSolutionSolutionsComplementairesProps) => {
  if (!fichesSolutionsComplementaires?.length) {
    return null;
  }

  return (
    <div className="fr-container flex flex-col items-center">
      <hgroup className="text-center">
        <h2 className="fr-h2">
          {fichesSolutionsComplementaires.length > 1
            ? `${fichesSolutionsComplementaires.length} solutions complémentaires`
            : "Solution complémentaire"}
        </h2>

        <p className="fr-text--xl">
          Les solutions complémentaires sont des solutions pour améliorer l’efficacité globale de rafraîchissement
        </p>
      </hgroup>

      <ul
        className={clsx(
          "m-0 flex w-full list-none flex-row gap-6 overflow-x-auto",
          "p-1 !pl-0 pb-4 [justify-content:safe_center]",
        )}
      >
        {fichesSolutionsComplementaires.map((fs) => (
          <li key={fs.documentId} className="flex p-0">
            <FicheSolutionCard ficheSolution={fs} />
          </li>
        ))}
      </ul>
      <GenericLink page="fichesSolution" className="fr-btn mt-6">
        Voir plus de solutions
      </GenericLink>
    </div>
  );
};
