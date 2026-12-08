import Image from "next/image";
import { notFound } from "next/navigation";
import { getTypeSolutionFromCode } from "@/src/helpers/type-fiche-solution";
import CustomTabButton from "@/src/components/common/CustomTabButton";
import FicheSolutionTabSynthese from "@/src/components/ficheSolution/FicheSolutionTabSynthese";
import FicheSolutionTabMateriaux from "@/src/components/ficheSolution/FicheSolutionTabMateriaux";
import FicheSolutionTabMiseEnOeuvre from "@/src/components/ficheSolution/FicheSolutionTabMiseEnOeuvre";
import FicheSolutionTabFinancements from "@/src/components/ficheSolution/FicheSolutionTabFinancements";
import FicheSolutionTabOups from "@/src/components/ficheSolution/FicheSolutionTabOups";
import { getFicheSolutionBySlug } from "@/src/lib/strapi/queries/fichesSolutionsQueries";
import { getStrapiImageUrl, STRAPI_IMAGE_KEY_SIZE } from "@/src/lib/strapi/strapiClient";
import clsx from "clsx";
import { FICHE_SOLUTION_CLIC_ONGLET } from "@/src/helpers/matomo/matomo-tags";
import { FicheSolutionSideMenu } from "@/src/components/ficheSolution/fiche-solution-side-menu";
import { PublishInformation } from "@/src/components/common/publish-information";
import { customCaptureException } from "@/src/lib/sentry/sentryCustomMessage";
import { FicheSolutionHeader } from "@/src/components/ficheSolution/fiche-solution-header";
import CmsRichText from "@/src/components/common/CmsRichText";

export async function FicheSolution({ params }: { params: { ficheSolutionSlug: string; projetId: string } }) {
  const ficheSolution = await getFicheSolutionBySlug(params.ficheSolutionSlug);

  if (ficheSolution) {
    const typeSolution = getTypeSolutionFromCode(ficheSolution.type_solution);
    return (
      <>
        <FicheSolutionHeader ficheSolution={ficheSolution}/>
        <div className="fr-container flex flex-col gap-8 md:flex-row fr-my-7w">
          {ficheSolution.contexte_description && (
            <div className="basis-1/2">
              <h2 className="fr-h2">
                {ficheSolution.contexte_titre}
              </h2>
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
        <div className="fr-container relative flex flex-row">
          <FicheSolutionSideMenu
            ficheSolution={ficheSolution}
            className="hidden flex-none md:mt-[6.5rem] md:block md:w-56"
          />
          <div className="fr-tabs before:!shadow-none">
            <ul className="fr-tabs__list !m-0 !h-14 !p-0" role="tablist" aria-label="Menu fiche solution">
              <li role="presentation">
                <CustomTabButton
                  label="Synthèse"
                  isSelected={true}
                  contentId="synthese-panel"
                  className="ml-1"
                  matomoTrackEvent={FICHE_SOLUTION_CLIC_ONGLET("Synthese")}
                />
              </li>
              <li role="presentation">
                <CustomTabButton
                  label="Matériaux et coûts"
                  isSelected={false}
                  contentId="materiaux-panel"
                  className=""
                  matomoTrackEvent={FICHE_SOLUTION_CLIC_ONGLET("Materiaux")}
                />
              </li>
              <li role="presentation">
                <CustomTabButton
                  label="Mise en œuvre"
                  isSelected={false}
                  contentId="mise-en-oeuvre-panel"
                  className="customTab"
                  matomoTrackEvent={FICHE_SOLUTION_CLIC_ONGLET("Mis en oeuvre")}
                />
              </li>
              <li role="presentation">
                <CustomTabButton
                  label="Financements"
                  isSelected={false}
                  contentId="financements-panel"
                  className="customTab"
                  matomoTrackEvent={FICHE_SOLUTION_CLIC_ONGLET("Financements")}
                />
              </li>
              <li role="presentation">
                <CustomTabButton
                  label="Oups !"
                  isSelected={false}
                  contentId="oups-panel"
                  className="customTab"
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
