import clsx from "clsx";
import { ItemRetourExperienceExtraInfo } from "@/src/components/retourExperience/item-retour-experience-extra-info";
import ObjectifsDeveloppementDurable from "@/src/components/common/ObjectifsDeveloppementDurable";
import { getClimatLabelFromCode } from "@/src/helpers/retourExperience/climatRetourExperience";
import { getTemporaliteLabelFromCode } from "@/src/helpers/retourExperience/temporaliteRetourExperience";
import { getTypeSolutionFromCode, TypeFicheSolution } from "@/src/helpers/type-fiche-solution";
import { RetourExperience } from "@/src/lib/strapi/types/api/retour-experience";

type RetourExperienceExtraInfoPanelProps = {
  retourExperience: RetourExperience;
  className?: string;
};

const columnClassName =
  "flex flex-col justify-center gap-2 py-4 first:pt-0 last:pb-0 lg:px-10 lg:py-0 lg:first:pl-0 lg:last:pr-0";

export const RetourExperienceExtraInfoPanel = ({
  retourExperience,
  className,
}: RetourExperienceExtraInfoPanelProps) => {
  const typesSolution = ((retourExperience.types_solutions as string[] | undefined) ?? [])
    .map(getTypeSolutionFromCode)
    .filter((typeSolution): typeSolution is TypeFicheSolution => !!typeSolution);

  return (
    <div
      className={clsx(
        "flex flex-col divide-y divide-dsfr-border-default-grey border border-solid border-dsfr-border-default-grey",
        "p-6 lg:flex-row lg:divide-x lg:divide-y-0 fr-text--sm",
        className,
      )}
    >
      {typesSolution.length > 0 && (
        <div className={clsx(columnClassName, "lg:items-center [&_.fr-tag]:mb-2 min-w-40")}>
          {typesSolution.map((typeSolution) => (
            <div key={typeSolution.code}>{typeSolution.tag}</div>
          ))}
        </div>
      )}
      <div className={clsx(columnClassName, "min-w-[25%]")}>
        <ItemRetourExperienceExtraInfo title="Échelle du projet" content={retourExperience.echelle} />
        <ItemRetourExperienceExtraInfo
          title="Temporalité du projet"
          content={getTemporaliteLabelFromCode(retourExperience.temporalite)}
        />
        <ItemRetourExperienceExtraInfo
          title="Climat actuel"
          content={getClimatLabelFromCode(retourExperience.climat_actuel)}
        />
        <ItemRetourExperienceExtraInfo
          title="Climat futur"
          content={getClimatLabelFromCode(retourExperience.climat_futur)}
        />
      </div>
      <div className={clsx(columnClassName, "min-w-[25%]")}>
        <ItemRetourExperienceExtraInfo title="Coût global" content={retourExperience.cout} />
        <ItemRetourExperienceExtraInfo title="Contact" content={retourExperience.contact} />
        <ItemRetourExperienceExtraInfo title="Porteur de projet" content={retourExperience.porteur} />
      </div>
      {retourExperience.odds?.length > 0 && (
        <div className={clsx(columnClassName, "min-w-[25%]")}>
          <ObjectifsDeveloppementDurable
            objectifs={retourExperience.odds}
            imageSize={70}
            titleClassName="mb-4 text-dsfr-text-title-grey"
          />
        </div>
      )}
    </div>
  );
};
