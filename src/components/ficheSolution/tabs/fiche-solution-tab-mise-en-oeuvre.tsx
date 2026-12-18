import Accordion from "@codegouvfr/react-dsfr/Accordion";
import CmsRichText from "@/src/components/common/CmsRichText";
import CustomTodoStep from "@/src/components/common/CustomTodoStep";
import { isEmpty } from "@/src/helpers/listUtils";
import { FicheSolution } from "@/src/lib/strapi/types/api/fiche-solution";
import CallOut from "@codegouvfr/react-dsfr/CallOut";

export default function FicheSolutionTabMiseEnOeuvre({ ficheAttributes }: { ficheAttributes: FicheSolution }) {
  const diagStepToShow = !isEmpty(ficheAttributes.etapes_diagnostic);
  const meoStepToShow = !isEmpty(ficheAttributes.etapes_mise_en_oeuvre);
  const entretienStepToShow = !isEmpty(ficheAttributes.etapes_entretien);

  return (
    <div>
      <div className="fr-accordions-group">
        {diagStepToShow && (
          <Accordion label="Diagnostic en amont" defaultExpanded classes={{ collapse: "!px-0 !pt-0" }} titleAs="h3">
            <div className="!mt-0 flex flex-col gap-8 bg-dsfr-background-contrast-info px-12 py-10">
              {ficheAttributes.etapes_diagnostic?.map((diag) => (
                <CustomTodoStep key={diag.titre} title={diag.titre} label={diag.description} />
              ))}
            </div>
          </Accordion>
        )}
        {meoStepToShow && (
          <Accordion
            label="Étapes de mise en œuvre"
            defaultExpanded={!diagStepToShow}
            classes={{ collapse: "!px-0 !pt-0" }}
            titleAs="h3"
          >
            <div className="flex flex-col gap-8 bg-dsfr-background-contrast-info px-12 py-10">
              {ficheAttributes.etapes_mise_en_oeuvre?.map((etapeMeo) => (
                <CustomTodoStep key={etapeMeo.titre} title={etapeMeo.titre} label={etapeMeo.description} />
              ))}
            </div>
          </Accordion>
        )}
        {entretienStepToShow && (
          <Accordion
            label="Entretien"
            defaultExpanded={!diagStepToShow && !meoStepToShow}
            classes={{ collapse: "!px-0 !pt-0" }}
            titleAs="h3"
          >
            <div className="flex flex-col gap-8 bg-dsfr-background-contrast-info px-12 py-10">
              {ficheAttributes.etapes_entretien?.map((etapeEntretien) => (
                <CustomTodoStep
                  key={etapeEntretien.titre}
                  title={etapeEntretien.titre}
                  label={etapeEntretien.description}
                />
              ))}
            </div>
          </Accordion>
        )}
      </div>
      {ficheAttributes.point_vigilance && (
        <CallOut
          id="points-de-vigilance"
          title="Points de vigilance"
          iconId="ri-alert-line"
          titleAs="h3"
          className="fr-my-6w"
          classes={{
            title: "fr-h4",
            text: "ml-4",
            root: "before:text-dsfr-border-default-blue-cumulus bg-dsfr-beige-galet",
          }}
          colorVariant="blue-cumulus"
          bodyAs="div"
        >
          <CmsRichText label={ficheAttributes.point_vigilance} />
        </CallOut>
      )}
    </div>
  );
}
