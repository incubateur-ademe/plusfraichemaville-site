import { Metadata } from "next";
import { computeMetadata } from "@/src/helpers/metadata/helpers";
import { getRetoursExperiencesDiag } from "@/src/lib/strapi/queries/retour-experience-diag-queries";
import { RetourExperienceDiagCard } from "@/src/components/retour-experience-diag/retour-experience-diag-card";
import EspaceProjetIncentiveComponent from "@/src/components/common/espace-projet-incentive/espace-projet-incentive-component";

export const metadata: Metadata = computeMetadata("Diagnostics réalisés par les collectivités");

export default async function SurchauffeUrbaineListeRetourExperiencePage() {
  const allRetoursExperiences = await getRetoursExperiencesDiag();

  return (
    <div className="fr-container">
      <h1 className="fr-h3 !mb-2 mt-8">Diagnostics réalisés par les collectivités</h1>
      <div className=" text-lg">
        Découvrez les retours d’expérience des collectivités qui ont réalisé des diagnostics
      </div>
      <div className="mt-8">
        <ul className="flex grow list-none flex-wrap justify-center gap-6 p-0 !pl-0 md:justify-normal">
          {allRetoursExperiences.map((retourExperience) => (
            <li key={retourExperience.documentId} className="flex">
              <RetourExperienceDiagCard rex={retourExperience} className="w-80" flatStyle={false} />
            </li>
          ))}
        </ul>
        <div className="mb-4 mt-10 max-w-[38rem] text-lg font-bold">
          Rendez-vous sur l’espace projet pour avoir le contact des collectivités et des prestataires de ces diagnostics
        </div>
        <EspaceProjetIncentiveComponent
          message="Plus fraîche ma ville vous accompagne à chaque étape de votre projet
    de rafraîchissement, depuis le diagnostic jusqu’à la mise en œuvre des solutions."
          imagePath="/images/espace-projet-incentive/icons/diagnostic.svg"
        />
      </div>
    </div>
  );
}
