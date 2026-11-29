import CmsRichText from "../common/CmsRichText";
import { FicheDiagnosticBlocText } from "./fiche-diagnostic-bloc-text";
import { FicheDiagnostic } from "@/src/lib/strapi/types/api/fiche-diagnostic";

export const FicheDiagnosticMiseEnOeuvreBloc = ({ attributes }: { attributes: FicheDiagnostic }) => {
  const meo = attributes.etapes_mise_en_oeuvre ?? [];
  const half = Math.ceil(meo.length / 2);
  const columns = [meo.slice(0, half), meo.slice(half)].filter((column) => column.length > 0);

  return (
    <div>
      <FicheDiagnosticBlocText title="Mise en œuvre" />
      <div className="grid grid-cols-1 gap-x-24 gap-y-6 md:grid-cols-2">
        {columns.map((column, columnIndex) => (
          <ol
            key={columnIndex}
            start={columnIndex * half + 1}
            className="flex list-none flex-col gap-6 !pl-0 [--ol-content:none]"
          >
            {column.map((m, index) => (
              <li key={m.titre} className="fr-text--xl !pb-0 font-bold">
                <div className="fr-text--xl !m-0 flex gap-2 font-bold">
                  <i className="ri-checkbox-circle-line shrink-0 text-picto-highlight-diagnostic" aria-hidden />
                  <span className="shrink-0">{columnIndex * half + index + 1}.</span>
                  <span>{m.titre}</span>
                </div>
                <CmsRichText label={m.description} className="fr-text--md mt-4 font-normal" />
              </li>
            ))}
          </ol>
        ))}
      </div>
      {attributes.materiel && (
        <div className="h-fit rounded-2xl bg-dsfr-beige-galet pb-8 pl-6 pr-4 pt-8">
          <h2 className="fr-h4">Matériel et données nécessaires</h2>
          <CmsRichText label={attributes.materiel} />
        </div>
      )}
    </div>
  );
};
