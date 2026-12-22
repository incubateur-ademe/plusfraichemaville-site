import { FicheDiagnosticCardData } from "@/src/lib/strapi/types/api/fiche-diagnostic";
import { FicheDiagnosticCard } from "@/src/components/fiches-diagnostic/fiche-diagnostic-card";
import { isEmpty } from "@/src/helpers/listUtils";
import clsx from "clsx";
import { FicheDiagnosticVoirToutesButton } from "@/src/components/fiches-diagnostic/fiche-diagnostic-voir-toutes-button";

type FicheDiagnosticDiagnosticsComplementairesProps = {
  fichesDiagnosticsAssociees?: FicheDiagnosticCardData[];
};

export const FicheDiagnosticDiagnosticsComplementaires = ({
  fichesDiagnosticsAssociees,
}: FicheDiagnosticDiagnosticsComplementairesProps) => {
  if (!fichesDiagnosticsAssociees || isEmpty(fichesDiagnosticsAssociees)) {
    return null;
  }

  return (
    <div className="fr-container flex flex-col items-center">
      <hgroup className="text-center">
        <h2 className="fr-h2 fr-mb-6w">
          {fichesDiagnosticsAssociees.length > 1
            ? `${fichesDiagnosticsAssociees.length} diagnostics associés`
            : "Diagnostic associé"}
        </h2>
      </hgroup>

      <ul
        className={clsx(
          "m-0 flex w-full list-none flex-row gap-6 overflow-x-auto p-1 !pl-0",
          "pb-4 [justify-content:safe_center]",
        )}
      >
        {fichesDiagnosticsAssociees.map((ficheDiagnostic) => (
          <li key={ficheDiagnostic.documentId} className="flex p-0">
            <FicheDiagnosticCard ficheDiagnostic={ficheDiagnostic} />
          </li>
        ))}
      </ul>
      <FicheDiagnosticVoirToutesButton />
    </div>
  );
};
