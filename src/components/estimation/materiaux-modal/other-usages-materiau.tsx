import Tooltip from "@codegouvfr/react-dsfr/Tooltip";
import { EstimationFicheSolution } from "@/src/lib/prisma/prismaCustomTypes";
import { getUniteCoutFromCode } from "@/src/helpers/cout/cout-common";
import { Materiau } from "@/src/lib/strapi/types/api/materiau";
import { constructPluralString } from "@/src/helpers/common";
import { useEstimationFichesSolutions } from "@/src/hooks/use-estimation-fiches-solutions";
import clsx from "clsx";

interface OtherUsagesMateriauProps {
  materiauId: string;
  ficheSolutionId: string;
  currentMateriauQuantity?: number;
  allEstimationsFichesSolutions: EstimationFicheSolution[];
  materiau: Materiau | undefined;
  showQuantity?: boolean;
  className?: string;
}

export default function OtherUsagesMateriau({
  materiauId,
  ficheSolutionId,
  currentMateriauQuantity = 0,
  materiau,
  allEstimationsFichesSolutions,
  showQuantity = true,
  className,
}: OtherUsagesMateriauProps) {
  const { allFichesSolutions } = useEstimationFichesSolutions(allEstimationsFichesSolutions);

  const otherUsages =
    allFichesSolutions?.filter(
      (fs) => fs.documentId !== ficheSolutionId && fs.materiaux?.some((m) => m.documentId === materiauId),
    ) || [];

  const uniteCoutMateriau = getUniteCoutFromCode(materiau?.cout_unite);

  const otherQuantity = otherUsages.reduce((acc, fs) => {
    const efs = allEstimationsFichesSolutions.find((e) => e.fiche_solution_id === fs.documentId);
    const em = efs?.estimation_materiaux.find((m) => m.materiau_id === materiauId);
    return acc + (em?.quantite || 0);
  }, 0);
  const totalQuantity = currentMateriauQuantity + otherQuantity;

  if (otherUsages.length === 0) {
    return null;
  }

  return (
    <div className={clsx("gap-1 text-sm text-dsfr-text-mention-grey", className)}>
      {`Utilisé dans ${constructPluralString(otherUsages.length, "autre", "autres")} `}
      <span className="text-nowrap">
        {constructPluralString(otherUsages.length, "solution ", "solutions ", false)}
        <Tooltip
          kind="hover"
          title={
            <ul>
              {otherUsages.map((fs) => (
                <li key={fs.documentId}>{fs.titre}</li>
              ))}
            </ul>
          }
        >
          <i className="fr-icon-information-line fr-icon--sm" aria-hidden="true"></i>
        </Tooltip>
      </span>
      {showQuantity && (
        <div className="mt-1 text-sm font-bold">
          Quantité totale :{" "}
          {constructPluralString(totalQuantity, uniteCoutMateriau.unitLabel, uniteCoutMateriau.unitLabelPlural)}
        </div>
      )}
    </div>
  );
}
