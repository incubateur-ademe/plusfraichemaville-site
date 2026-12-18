import { notFound } from "next/navigation";
import { getFicheSolutionBySlug } from "@/src/lib/strapi/queries/fichesSolutionsQueries";
import { customCaptureException } from "@/src/lib/sentry/sentryCustomMessage";
import { FicheSolutionHeader } from "@/src/components/ficheSolution/fiche-solution-header";
import CmsRichText from "@/src/components/common/CmsRichText";
import { FicheSolutionProjetsRealises } from "@/src/components/ficheSolution/fiche-solution-projets-realises";
import { FicheSolutionSolutionsComplementaires } from "@/src/components/ficheSolution/fiche-solution-solutions-complementaires";
import { getCreditsImageForFicheSolution } from "@/src/helpers/credits-image";
import { FicheSolutionEspaceProjetIncentive } from "@/src/components/ficheSolution/fiche-solution-espace-projet-incentive";
import { FicheSolutionTabs } from "@/src/components/ficheSolution/tabs/fiche-solution-tabs";
import { CreditsComponent } from "@/src/components/common/credits-component";
import { SeparatorY } from "@/src/components/common/separator";
import { isEmpty } from "@/src/helpers/listUtils";

export async function FicheSolution({ params }: { params: { ficheSolutionSlug: string; projetId: string } }) {
  const ficheSolution = await getFicheSolutionBySlug(params.ficheSolutionSlug);
  const creditsImage = getCreditsImageForFicheSolution(ficheSolution);

  if (ficheSolution) {
    return (
      <>
        <FicheSolutionHeader ficheSolution={ficheSolution} />
        <div className="fr-container fr-my-7w flex flex-col gap-12 md:flex-row">
          {ficheSolution.contexte_description && (
            <div className="basis-1/2">
              <h2 className="fr-h2">{ficheSolution.contexte_titre}</h2>
              <CmsRichText label={ficheSolution.contexte_description} className="text-dsfr-text-title-grey" />
            </div>
          )}
          <SeparatorY className="hidden md:block" />
          <hr className="mt-1 pb-1 md:hidden" />
          {ficheSolution.rafraichissement_attendu_description && (
            <div className="basis-1/2">
              <h2 className="fr-h2">Rafraîchissement attendu</h2>
              <CmsRichText
                label={ficheSolution.rafraichissement_attendu_description}
                className="text-dsfr-text-title-grey"
              />
            </div>
          )}
        </div>
        <section className="fr-container">
          <FicheSolutionTabs ficheSolution={ficheSolution} />
        </section>
        {!isEmpty(ficheSolution.solution_retour_experiences) && (
          <section className="fr-py-7w bg-dsfr-background-contrast-cumuls">
            <FicheSolutionProjetsRealises solutionRetourExperiences={ficheSolution.solution_retour_experiences} />
          </section>
        )}
        <section className="fr-container fr-py-7w flex flex-col items-start gap-12 md:flex-row">
          {!!ficheSolution.en_savoir_plus && (
            <div className="max-w-[41rem] basis-[60%] only:max-w-none only:basis-full">
              <h2 className="fr-h2">En savoir plus</h2>
              <CmsRichText label={ficheSolution.en_savoir_plus} className="text-dsfr-text-title-grey" />
            </div>
          )}
          <FicheSolutionEspaceProjetIncentive />
        </section>
        {!isEmpty(ficheSolution.fiches_solutions_complementaires) && (
          <section className="fr-py-7w bg-dsfr-background-contrast-cumuls">
            <FicheSolutionSolutionsComplementaires
              fichesSolutionsComplementaires={ficheSolution.fiches_solutions_complementaires}
            />
          </section>
        )}
        <section className="fr-container">
          {!!ficheSolution.credits && (
            <CreditsComponent credits={ficheSolution.credits} label="Crédits" className="fr-my-5w" />
          )}
          {creditsImage.length > 0 && <CreditsComponent credits={creditsImage.join(", ")} label="Crédits images" />}
        </section>
      </>
    );
  } else {
    customCaptureException(
      `Fiche solution non trouvée ${params.ficheSolutionSlug}`,
      new Error("Fiche solution non trouvée"),
    );
    notFound();
  }
}
