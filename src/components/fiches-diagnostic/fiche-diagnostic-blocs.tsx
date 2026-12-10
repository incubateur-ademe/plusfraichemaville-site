import { FicheDiagnosticBlocPresentation } from "./fiche-diagnostic-bloc-presentation";
import { FicheDiagnosticMiseEnOeuvreBloc } from "./fiche-diagnostic-bloc-meo";
import { FicheDiagnostic } from "@/src/lib/strapi/types/api/fiche-diagnostic";
import { FicheDiagnosticBlocText } from "./fiche-diagnostic-bloc-text";
import { FicheDiagnosticBlocRetourExperience } from "@/src/components/fiches-diagnostic/fiche-diagnostic-bloc-retour-experience";
import { getCreditsImageForFicheDiagnostic } from "@/src/helpers/credits-image";
import { FicheDiagnosticDiagnosticsComplementaires } from "@/src/components/fiches-diagnostic/fiche-diagnostic-diagnostics-complementaires";
import { isEmpty } from "@/src/helpers/listUtils";
import { CreditsComponent } from "@/src/components/common/credits-component";

type FicheDiagnosticBlocsProps = {
  ficheDiagnostic: FicheDiagnostic;
};

export const FicheDiagnosticBlocs = ({ ficheDiagnostic }: FicheDiagnosticBlocsProps) => {
  const attributes = ficheDiagnostic;
  const creditsImage = getCreditsImageForFicheDiagnostic(attributes);
  return (
    <div>
      <div className="fr-container fr-mb-7w">
        <FicheDiagnosticBlocPresentation ficheDiagnostic={ficheDiagnostic} />
      </div>
      {!isEmpty(ficheDiagnostic.lien_rex_diagnostics ?? []) && (
        <section className="fr-py-7w bg-dsfr-background-alt-yellow-tournesol">
          <FicheDiagnosticBlocRetourExperience ficheDiagnostic={ficheDiagnostic} />
        </section>
      )}
      <div className="fr-container fr-my-7w">
        <FicheDiagnosticMiseEnOeuvreBloc attributes={attributes} />
      </div>
      <div className="fr-container">
        {!!attributes.en_savoir_plus_description && (
          <FicheDiagnosticBlocText
            title="En savoir plus"
            text={attributes.en_savoir_plus_description}
            classname="fr-mb-7w"
          />
        )}
        {!!attributes.partenaire && (
          <CreditsComponent label="Crédits" credits={attributes.partenaire} className="fr-mb-6w" />
        )}
        {creditsImage.length > 0 && (
          <CreditsComponent label="Crédits images" credits={creditsImage.join(", ")} className="fr-mb-6w" />
        )}
      </div>
      {!isEmpty(attributes.fiches_diagnostics_associees) && (
        <section className="fr-py-7w bg-dsfr-background-alt-yellow-tournesol">
          <FicheDiagnosticDiagnosticsComplementaires
            fichesDiagnosticsAssociees={attributes.fiches_diagnostics_associees}
          />
        </section>
      )}
    </div>
  );
};
