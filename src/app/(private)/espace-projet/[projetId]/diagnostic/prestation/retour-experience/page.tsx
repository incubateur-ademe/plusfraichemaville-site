import { Metadata } from "next";
import { computeMetadata } from "@/src/helpers/metadata/helpers";
import BannerProjetBreadcrumb from "@/src/components/espace-projet/banner/banner-projet-breadcrumb";
import { BREADCRUMB_DIAG_REX_LISTE } from "@/src/components/espace-projet/banner/breadcrumb-list/espace-projet-breadcurmb-diag";
import { RetourExperienceDiagCardEspaceProjet } from "@/src/components/retour-experience-diag/retour-experience-diag-card-espace-projet";
import { getRetoursExperiencesDiagWithContacts } from "@/src/lib/strapi/queries/retour-experience-diag-queries";

export const metadata: Metadata = computeMetadata("Diagnostics réalisés par les collectivités");

export default async function EspaceProjetRetoursExperienceDiagPage() {
  const retoursExperienceDiag = await getRetoursExperiencesDiagWithContacts();

  return (
    <>
      <BannerProjetBreadcrumb step={BREADCRUMB_DIAG_REX_LISTE} />
      <div className="fr-container pb-14 pt-8">
        <h1 className="fr-h3 !mb-2">Diagnostics réalisés par les collectivités</h1>
        <div className="text-lg">
          Découvrez les retours d’expérience des collectivités qui ont réalisé des diagnostics
        </div>
        <ul className="mt-8 flex list-none flex-wrap justify-center gap-6 p-0 !pl-0 md:justify-normal">
          {retoursExperienceDiag.map((rex) => (
            <li key={rex.documentId} className="flex">
              <RetourExperienceDiagCardEspaceProjet rex={rex} className="w-80" />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
