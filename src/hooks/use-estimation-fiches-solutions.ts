import { useMemo } from "react";
import { EstimationFicheSolution } from "@/src/lib/prisma/prismaCustomTypes";
import { FicheSolution } from "@/src/lib/strapi/types/api/fiche-solution";
import { useImmutableSwrWithFetcher } from "@/src/hooks/use-swr-with-fetcher";
import { makeFicheSolutionCompleteUrlApi } from "@/src/components/ficheSolution/helpers";

export function useEstimationFichesSolutions(estimationsFichesSolutions?: EstimationFicheSolution[]) {
  const allFicheSolutionIds = useMemo(
    () => estimationsFichesSolutions?.map((efs) => efs.fiche_solution_id) || [],
    [estimationsFichesSolutions],
  );

  const { data: allFichesSolutions, isLoading: isFichesSolutionsLoading } = useImmutableSwrWithFetcher<FicheSolution[]>(
    allFicheSolutionIds.length > 0 ? makeFicheSolutionCompleteUrlApi(allFicheSolutionIds) : null,
  );

  return { allFichesSolutions, isFichesSolutionsLoading };
}
