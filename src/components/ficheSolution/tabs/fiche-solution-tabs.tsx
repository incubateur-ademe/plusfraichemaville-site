import CustomTabButton from "@/src/components/common/CustomTabButton";
import FicheSolutionTabMateriaux from "@/src/components/ficheSolution/tabs/fiche-solution-tab-materiaux";
import FicheSolutionTabMiseEnOeuvre from "@/src/components/ficheSolution/tabs/fiche-solution-tab-mise-en-oeuvre";
import FicheSolutionTabFinancements from "@/src/components/ficheSolution/tabs/fiche-solution-tab-financements";
import FicheSolutionTabOups from "@/src/components/ficheSolution/tabs/FicheSolutionTabOups";
import { FICHE_SOLUTION_CLIC_ONGLET } from "@/src/helpers/matomo/matomo-tags";
import { FicheSolution } from "@/src/lib/strapi/types/api/fiche-solution";

type FicheSolutionTabsProps = {
  ficheSolution: FicheSolution;
};

export const FicheSolutionTabs = ({ ficheSolution }: FicheSolutionTabsProps) => {
  return (
    <div className="relative flex flex-row">
      <div className="fr-tabs before:!shadow-none">
        <ul className="fr-tabs__list tertiaryNavTabList !h-14" role="tablist" aria-label="Menu fiche solution">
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
  );
};
