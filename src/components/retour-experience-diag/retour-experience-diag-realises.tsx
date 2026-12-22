import clsx from "clsx";
import { LienRexDiagnostic } from "@/src/lib/strapi/types/api/retour-experience-diagnostic";
import CmsRichText from "../common/CmsRichText";
import { FicheDiagnosticCard } from "@/src/components/fiches-diagnostic/fiche-diagnostic-card";
import { RetourExperienceDiagEspaceProjetButton } from "@/src/components/retour-experience-diag/retour-experience-diag-espace-projet-button";

type RetourExperienceDiagRealisesProps = {
  lienRexDiagnostics: LienRexDiagnostic[];
};

export const RetourExperienceDiagRealises = ({ lienRexDiagnostics }: RetourExperienceDiagRealisesProps) => {
  const liensAvecFiche = lienRexDiagnostics.filter((lien) => !!lien.fiche_diagnostic);
  const nbDiagnostics = liensAvecFiche.length;

  if (nbDiagnostics === 0) return null;

  return (
    <div className="fr-container">
      <h2 className="fr-h3 mb-10 text-center">
        {nbDiagnostics > 1
          ? `Les ${nbDiagnostics} diagnostics réalisés pour ce projet`
          : "Le diagnostic réalisé pour ce projet"}
      </h2>
      <div
        className={clsx(
          "flex flex-col items-center gap-y-12",
          "md:flex-row md:flex-wrap md:items-stretch md:justify-center",
          "divide-y-4 divide-dsfr-yellow-moutarde-diagnostic md:divide-x-4 md:divide-y-0",
        )}
      >
        {liensAvecFiche.map((lienRexDiagnostic) => (
          <div
            key={lienRexDiagnostic.documentId}
            className="flex w-[18rem] flex-col items-center gap-6 pt-12 first:pt-0 md:box-content md:px-10 md:pt-0"
          >
            <FicheDiagnosticCard ficheDiagnostic={lienRexDiagnostic.fiche_diagnostic!} displayAllInfos={false} />
            {lienRexDiagnostic.description && <CmsRichText label={lienRexDiagnostic.description} />}
          </div>
        ))}
      </div>
      <RetourExperienceDiagEspaceProjetButton />
    </div>
  );
};
