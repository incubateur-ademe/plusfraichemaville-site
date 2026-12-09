import { FicheDiagnostic } from "@/src/lib/strapi/types/api/fiche-diagnostic";
import { RetourExperienceDiagCard } from "../retour-experience-diag/retour-experience-diag-card";
import { isEmpty } from "@/src/helpers/listUtils";
import clsx from "clsx";
import Button from "@codegouvfr/react-dsfr/Button";
import { PFMV_ROUTES } from "@/src/helpers/routes";

export const FicheDiagnosticBlocRetourExperience = ({ ficheDiagnostic }: { ficheDiagnostic: FicheDiagnostic }) => {
  const rex = ficheDiagnostic.lien_rex_diagnostics ?? [];
  if (isEmpty(rex)) {
    return null;
  }

  return (
    <div className="fr-container flex flex-col items-center">
      <hgroup className="text-center">
        <h2 className="fr-h2">
          {rex.length > 1
            ? `Découvrir les ${rex.length} projets de diagnostic réalisés`
            : "Découvrir le projet de diagnostic réalisé"}
        </h2>
        <p className="fr-text--xl">
          Consultez les retours d’expériences de collectivités qui ont mis en place cette méthode.
        </p>
      </hgroup>

      <ul
        className={clsx(
          "m-0 flex w-full list-none flex-row gap-6 overflow-x-auto p-1 !pl-0",
          "pb-4 [justify-content:safe_center]",
        )}
      >
        {rex.map((r) => (
          <li key={r.documentId} className="flex p-0">
            <RetourExperienceDiagCard rex={r.retour_experience_diagnostic} className="h-full !w-[20rem]" />
          </li>
        ))}
      </ul>
      <Button className="mt-6" linkProps={{ href: PFMV_ROUTES.RETOURS_EXPERIENCE_DIAGNOSTIC }}>
        Voir plus de diagnostics réalisés
      </Button>
    </div>
  );
};
