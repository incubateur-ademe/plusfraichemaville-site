import { Suspense } from "react";
import { FicheSolutionCardData } from "@/src/lib/strapi/types/api/fiche-solution";
import FicheSolutionFinancementsIncentive from "@/src/components/ficheSolution/fiche-solution-financements-incentive";
import FicheSolutionNbAidesLoader from "@/src/components/ficheSolution/fiche-solution-nb-aides-loader";

export default function FicheSolutionTabFinancements({
  ficheId,
  ficheAttributes,
}: {
  ficheId: string;
  ficheAttributes: FicheSolutionCardData;
}) {
  return (
    <div className="text-dsfr-text-title-grey">
      <div className="mb-10">
        <Suspense fallback={<FicheSolutionFinancementsIncentive ficheId={ficheId} nbAides={0} />}>
          <FicheSolutionNbAidesLoader ficheId={ficheId} ficheAttributes={ficheAttributes} />
        </Suspense>
      </div>
    </div>
  );
}
