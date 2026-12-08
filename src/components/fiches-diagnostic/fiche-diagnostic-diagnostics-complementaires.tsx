import { FicheDiagnostic } from "@/src/lib/strapi/types/api/fiche-diagnostic";
import { FicheDiagnosticCard } from "@/src/components/fiches-diagnostic/fiche-diagnostic-card";
import { isEmpty } from "@/src/helpers/listUtils";

type FicheDiagnosticDiagnosticsComplementairesProps = {
  fichesDiagnosticsAssociees?: FicheDiagnostic[];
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
        <h2 className="fr-h2">
          {fichesDiagnosticsAssociees.length > 1
            ? `${fichesDiagnosticsAssociees.length} diagnostics associés`
            : "Diagnostic associé"}
        </h2>
      </hgroup>

      <ul className="m-0 flex w-full list-none flex-row gap-6 overflow-x-auto p-1 pb-4 [justify-content:safe_center]">
        {fichesDiagnosticsAssociees.map((ficheDiagnostic) => (
          <li key={ficheDiagnostic.documentId} className="flex p-0">
            <FicheDiagnosticCard ficheDiagnostic={ficheDiagnostic} />
          </li>
        ))}
      </ul>
    </div>
  );
};
