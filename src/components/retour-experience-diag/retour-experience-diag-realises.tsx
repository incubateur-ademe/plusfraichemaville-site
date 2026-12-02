import { Fragment } from "react";
import clsx from "clsx";
import { LienRexDiagnostic } from "@/src/lib/strapi/types/api/lien-rex-diagnostic";
import CmsRichText from "../common/CmsRichText";
import { FicheDiagnosticCard } from "@/src/components/fiches-diagnostic/fiche-diagnostic-card";
import { SeparatorY } from "@/src/components/common/separator";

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
      <div className="flex flex-wrap justify-center gap-y-12 md:gap-x-10">
        {liensAvecFiche.map((lienRexDiagnostic, index) => (
          <Fragment key={lienRexDiagnostic.documentId}>
            {index > 0 && (
              <SeparatorY
                className={clsx("hidden self-stretch md:block", "!bg-dsfr-yellow-moutarde-diagnostic !opacity-100")}
              />
            )}
            <div className="flex w-80 flex-col items-center gap-6">
              <FicheDiagnosticCard ficheDiagnostic={lienRexDiagnostic.fiche_diagnostic!} displayAllInfos={false} />
              {lienRexDiagnostic.description && <CmsRichText label={lienRexDiagnostic.description} />}
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
};
