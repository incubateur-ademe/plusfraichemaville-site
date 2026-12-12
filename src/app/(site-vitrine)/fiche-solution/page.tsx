import { FicheSolutionSearchParams } from "@/src/components/ficheSolution/filters/fiche-solution-filters-helpers";
import { FichesSolutions } from "@/src/components/ficheSolution/fiches-solutions";
import { Metadata } from "next";
import { computeMetadata } from "@/src/helpers/metadata/helpers";
import { getAllFichesSolutions } from "@/src/lib/strapi/queries/fichesSolutionsQueries";
import AideDecisionIncentiveBanner from "@/src/components/common/espace-projet-incentive/aide-decision-incentive-banner";
import EspaceProjetIncentiveComponent from "@/src/components/common/espace-projet-incentive/espace-projet-incentive-component";

export const metadata: Metadata = computeMetadata(
  "Trouvez les solutions les plus adaptées à votre espace à rafraîchir",
);

export default async function FichesSolutionsPage(props: { searchParams: Promise<FicheSolutionSearchParams> }) {
  const searchParams = await props.searchParams;
  const allFichesSolutions = await getAllFichesSolutions();
  return (
    <div className="fr-container">
      <h1 className="fr-h3 !mb-2 mt-8">Trouvez les solutions les plus adaptées à votre espace à rafraîchir</h1>
      <AideDecisionIncentiveBanner className="mt-8" />
      <FichesSolutions allFichesSolutions={allFichesSolutions} searchParams={searchParams} />
    </div>
  );
}
