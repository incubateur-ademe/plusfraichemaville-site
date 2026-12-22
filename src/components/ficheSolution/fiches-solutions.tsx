import FicheSolutionCard from "./fiche-solution-card";
import { getFullUrl, PFMV_ROUTES } from "@/src/helpers/routes";
import { FicheSolutionCardData } from "@/src/lib/strapi/types/api/fiche-solution";
import { FicheSolutionFilters } from "@/src/components/ficheSolution/filters/fiche-solution-filters";
import {
  FicheSolutionSearchParams,
  filterFichesSolutions,
} from "@/src/components/ficheSolution/filters/fiche-solution-filters-helpers";

type FichesSolutionsProps = {
  searchParams: FicheSolutionSearchParams;
  allFichesSolutions: FicheSolutionCardData[];
};

export function FichesSolutions({ searchParams, allFichesSolutions }: FichesSolutionsProps) {
  const filteredFichesSolutions = filterFichesSolutions(allFichesSolutions, searchParams);
  return (
    <>
      <link rel="canonical" href={getFullUrl(PFMV_ROUTES.FICHES_SOLUTIONS)} />
      <FicheSolutionFilters />
      {filteredFichesSolutions.length === 0 ? (
        <div className="text-xl font-bold">Aucune fiche solution ne correspond à vos critères.</div>
      ) : (
        <ul className="m-0 flex list-none flex-wrap justify-center gap-6 p-0 !pl-0 md:justify-normal">
          {filteredFichesSolutions.map((ficheSolution) => (
            <li key={ficheSolution.documentId} className="flex">
              <FicheSolutionCard ficheSolution={ficheSolution} titleHeadingLevel="h2" />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
