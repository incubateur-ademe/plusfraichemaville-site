import Image from "next/image";
import clsx from "clsx";
import { FicheSolutionCardData } from "@/src/lib/strapi/types/api/fiche-solution";
import { getCoutFiche, getLabelCoutFourniture } from "@/src/helpers/cout/cout-fiche-solution";
import { getDelaiTravauxFiche } from "@/src/helpers/delaiTravauxFiche";
import { getPorteeBaisseTemperatureLabelFromCode } from "@/src/helpers/porteeBaisseTemperatureFicheSolution";
import { ICON_COLOR_FICHE_SOLUTION, TypeFiche } from "@/src/helpers/common";
import baisseICUIcon from "../../../public/images/fiches-solutions/picto-thermometre.svg";

type FicheSolutionCardInfosProps = {
  ficheSolution: FicheSolutionCardData;
  className?: string;
};

export const FicheSolutionCardInfos = ({ ficheSolution, className }: FicheSolutionCardInfosProps) => {
  const delaiTravaux = getDelaiTravauxFiche(
    TypeFiche.solution,
    ficheSolution.delai_travaux_minimum,
    ficheSolution.delai_travaux_maximum,
  );
  const cout = getCoutFiche(
    TypeFiche.solution,
    ficheSolution.cout_minimum,
    ficheSolution.cout_maximum,
    ficheSolution.cout_unite,
  );

  const rowClassName = clsx(
    "flex items-center justify-between gap-4 py-3",
    "border-0 border-t border-solid border-dsfr-border-default-grey",
  );

  return (
    <div className={clsx("text-sm", className)}>
      <div className={rowClassName}>
        {ficheSolution.baisse_temperature ? (
          <>
            <span className="font-bold">
              {getPorteeBaisseTemperatureLabelFromCode(ficheSolution.portee_baisse_temperature)}
            </span>
            <span className="shrink-0 text-[2rem] font-bold leading-8 text-dsfr-border-default-blue-cumulus">
              {`-${ficheSolution.baisse_temperature.toLocaleString("fr")}°C`}
            </span>
          </>
        ) : (
          <>
            <span className="font-bold">{ficheSolution.libelle_avantage_solution}</span>
            <Image className="size-10 shrink-0" src={baisseICUIcon} alt="" />
          </>
        )}
      </div>
      {delaiTravaux && (
        <div className={rowClassName}>
          <div>
            <div className="text-dsfr-text-mention-grey">Délais des travaux</div>
            <div className="font-bold">
              {`de ${ficheSolution.delai_travaux_minimum} à ${ficheSolution.delai_travaux_maximum} mois`}
            </div>
          </div>
          <div className="shrink-0">{delaiTravaux.icons(ICON_COLOR_FICHE_SOLUTION)}</div>
        </div>
      )}
      <div className={rowClassName}>
        <div>
          <div className="text-dsfr-text-mention-grey">Coût</div>
          <div className="font-bold">{getLabelCoutFourniture(ficheSolution)}</div>
        </div>
        {cout && <div className="shrink-0">{cout.icons(ICON_COLOR_FICHE_SOLUTION)}</div>}
      </div>
    </div>
  );
};
