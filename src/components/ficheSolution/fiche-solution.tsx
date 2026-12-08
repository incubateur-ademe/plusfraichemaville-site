import { notFound } from "next/navigation";
import CustomTabButton from "@/src/components/common/CustomTabButton";
import FicheSolutionTabSynthese from "@/src/components/ficheSolution/FicheSolutionTabSynthese";
import FicheSolutionTabMateriaux from "@/src/components/ficheSolution/FicheSolutionTabMateriaux";
import FicheSolutionTabMiseEnOeuvre from "@/src/components/ficheSolution/FicheSolutionTabMiseEnOeuvre";
import FicheSolutionTabFinancements from "@/src/components/ficheSolution/FicheSolutionTabFinancements";
import FicheSolutionTabOups from "@/src/components/ficheSolution/FicheSolutionTabOups";
import { getFicheSolutionBySlug } from "@/src/lib/strapi/queries/fichesSolutionsQueries";
import { FICHE_SOLUTION_CLIC_ONGLET } from "@/src/helpers/matomo/matomo-tags";
import { FicheSolutionSideMenu } from "@/src/components/ficheSolution/fiche-solution-side-menu";
import { customCaptureException } from "@/src/lib/sentry/sentryCustomMessage";
import { FicheSolutionHeader } from "@/src/components/ficheSolution/fiche-solution-header";
import CmsRichText from "@/src/components/common/CmsRichText";
import { FicheSolutionProjetsRealises } from "@/src/components/ficheSolution/fiche-solution-projets-realises";
import { FicheSolutionSolutionsComplementaires } from "@/src/components/ficheSolution/fiche-solution-solutions-complementaires";
import EspaceProjetIncentiveBanner from "../common/espace-projet-incentive/espace-projet-incentive-banner";
import { getCreditsImageForFicheSolution } from "@/src/helpers/credits-image";
import { RetourExperienceDiagPdf } from "@/src/components/retour-experience-diag/retour-experience-diag-pdf";
import {
  FicheSolutionEspaceProjetIncentive
} from "@/src/components/ficheSolution/fiche-solution-espace-projet-incentive";

export async function FicheSolution({ params }: { params: { ficheSolutionSlug: string; projetId: string } }) {
  const ficheSolution = await getFicheSolutionBySlug(params.ficheSolutionSlug);
  const creditsImage = getCreditsImageForFicheSolution(ficheSolution);

  if (ficheSolution) {
    return (
      <>
        <FicheSolutionHeader ficheSolution={ficheSolution} />
        <div className="fr-container fr-my-7w flex flex-col gap-8 md:flex-row">
          {ficheSolution.contexte_description && (
            <div className="basis-1/2">
              <h2 className="fr-h2">{ficheSolution.contexte_titre}</h2>
              <CmsRichText label={ficheSolution.contexte_description} className="text-dsfr-text-title-grey" />
            </div>
          )}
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
        <section className="bg-dsfr-background-contrast-cumuls fr-py-7w">
          <FicheSolutionProjetsRealises solutionRetourExperiences={ficheSolution.solution_retour_experiences} />
        </section>
        <section className="fr-container fr-py-7w flex flex-col items-start gap-12 md:flex-row">
          {!!ficheSolution.en_savoir_plus && (
            <div className="basis-[60%] max-w-[41rem]">
              <h2 className="fr-h2">En savoir plus</h2>
              <CmsRichText label={ficheSolution.en_savoir_plus} className="text-dsfr-text-title-grey" />
            </div>
          )}
          <FicheSolutionEspaceProjetIncentive/>
        </section>
        <section className="bg-dsfr-background-contrast-cumuls fr-py-7w">
          <FicheSolutionSolutionsComplementaires
            fichesSolutionsComplementaires={ficheSolution.fiches_solutions_complementaires}
          />
        </section>
        <section>
          {!!ficheSolution.credits && (
            <>
              <hr className="mt-12 pb-8" />
              <h2 className="mb-4 text-[1.375rem] font-bold text-dsfr-text-title-grey">Crédits</h2>
              <CmsRichText label={ficheSolution.credits} className="text-dsfr-text-title-grey" />
            </>
          )}
          {creditsImage.length > 0 && (
            <>
              <hr className="mt-12 pb-8" />
              <h2 className="mb-4 font-bold text-dsfr-text-title-grey">Crédits images</h2>
              <div>{creditsImage.join(", ")}</div>
            </>
          )}
        </section>
        <div className="fr-container relative flex flex-row">
          <FicheSolutionSideMenu
            ficheSolution={ficheSolution}
            className="hidden flex-none md:mt-[6.5rem] md:block md:w-56"
          />
          <div className="fr-tabs before:!shadow-none">
            <ul className="fr-tabs__list tertiaryNavTabList !h-14" role="tablist" aria-label="Menu fiche solution">
              <li role="presentation">
                <CustomTabButton
                  label="Synthèse"
                  isSelected={true}
                  contentId="synthese-panel"
                  className="tertiaryNavTab"
                  matomoTrackEvent={FICHE_SOLUTION_CLIC_ONGLET("Synthese")}
                />
              </li>
              <li role="presentation">
                <CustomTabButton
                  label="Matériaux et coûts"
                  isSelected={false}
                  contentId="materiaux-panel"
                  className="tertiaryNavTab"
                  matomoTrackEvent={FICHE_SOLUTION_CLIC_ONGLET("Materiaux")}
                />
              </li>
              <li role="presentation">
                <CustomTabButton
                  label="Mise en œuvre"
                  isSelected={false}
                  contentId="mise-en-oeuvre-panel"
                  className="tertiaryNavTab"
                  matomoTrackEvent={FICHE_SOLUTION_CLIC_ONGLET("Mis en oeuvre")}
                />
              </li>
              <li role="presentation">
                <CustomTabButton
                  label="Financements"
                  isSelected={false}
                  contentId="financements-panel"
                  className="tertiaryNavTab"
                  matomoTrackEvent={FICHE_SOLUTION_CLIC_ONGLET("Financements")}
                />
              </li>
              <li role="presentation">
                <CustomTabButton
                  label="Oups !"
                  isSelected={false}
                  contentId="oups-panel"
                  className="tertiaryNavTab"
                  matomoTrackEvent={FICHE_SOLUTION_CLIC_ONGLET("Oups")}
                />
              </li>
            </ul>
            <div
              id="synthese-panel"
              className="fr-tabs__panel fr-tabs__panel--selected !px-0 md:!py-12"
              role="tabpanel"
            >
              <FicheSolutionSideMenu ficheSolution={ficheSolution} className="mb-4 flex-none md:hidden" />
              <FicheSolutionTabSynthese
                ficheSolutionId={ficheSolution.documentId}
                ficheSolution={ficheSolution}
                projetId={params.projetId}
              />
            </div>
            <div id="materiaux-panel" className="fr-tabs__panel !px-0 md:!py-12" role="tabpanel">
              <FicheSolutionTabMateriaux ficheSolution={ficheSolution} />
            </div>
            <div id="mise-en-oeuvre-panel" className="fr-tabs__panel !px-0 md:!py-12" role="tabpanel">
              <FicheSolutionTabMiseEnOeuvre ficheAttributes={ficheSolution} />
            </div>
            <div id="financements-panel" className="fr-tabs__panel !px-0 md:!py-12" role="tabpanel">
              <FicheSolutionTabFinancements ficheId={ficheSolution.documentId} ficheAttributes={ficheSolution} />
            </div>
            <div id="oups-panel" className="fr-tabs__panel !px-0 md:!py-12" role="tabpanel">
              <FicheSolutionTabOups ficheAttributes={ficheSolution} />
            </div>
          </div>
        </div>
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
