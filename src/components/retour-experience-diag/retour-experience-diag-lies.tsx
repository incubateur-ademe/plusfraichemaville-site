import clsx from "clsx";
import { GenericLink } from "@/src/components/common/generic-links/generic-link";
import { RetourExperienceDiagCard } from "@/src/components/retour-experience-diag/retour-experience-diag-card";
import { removeContactsFromRexDiag } from "@/src/helpers/retour-experience-diag";
import { RetourExperienceDiagnostic } from "@/src/lib/strapi/types/api/retour-experience-diagnostic";

type RetourExperienceDiagLiesProps = {
  retoursExperienceDiag: RetourExperienceDiagnostic["retour_experience_diagnostics"];
  showContacts: boolean;
};

export const RetourExperienceDiagLies = ({ retoursExperienceDiag, showContacts }: RetourExperienceDiagLiesProps) => (
  <div className="fr-container flex flex-col items-center">
    <h2 className="fr-h2 fr-mb-6w text-center">Découvrir d{"'"}autres diagnostics réalisés par les collectivités</h2>
    <ul
      className={clsx(
        "m-0 flex w-full list-none flex-row gap-6 overflow-x-auto p-1 !pl-0",
        "pb-4 [justify-content:safe_center]",
      )}
    >
      {retoursExperienceDiag.map((rex) => (
        <li key={rex.documentId} className="flex shrink-0 p-0">
          <RetourExperienceDiagCard
            rex={showContacts ? rex : removeContactsFromRexDiag(rex)}
            className={clsx("h-full", showContacts ? "w-80" : "w-[17.5rem]")}
          />
        </li>
      ))}
    </ul>
    <div className="mt-6 text-center">
      <GenericLink page="retoursExperienceDiagnostic" className="fr-btn">
        Voir plus de diagnostics
      </GenericLink>
    </div>
  </div>
);
