import clsx from "clsx";
import { RetourExperienceDiagnostic } from "@/src/lib/strapi/types/api/retour-experience-diagnostic";
import CmsRichText from "../common/CmsRichText";
import { SeparatorY } from "@/src/components/common/separator";

type RetourExperienceDiagInformationsProps = {
  rex: RetourExperienceDiagnostic;
};

type Information = {
  title: string;
  description?: string | null;
};

const InformationColumn = ({ informations }: { informations: Information[] }) => (
  <div className="flex flex-1 flex-col gap-6">
    {informations.map(
      (information) =>
        information.description && (
          <div key={information.title} className="text-sm text-dsfr-text-title-grey">
            <span>{information.title} : </span>
            <CmsRichText
              label={information.description}
              className="inline font-bold [&_p:first-child]:inline [&_p]:mb-0 [&_p]:text-sm"
            />
          </div>
        ),
    )}
  </div>
);

export const RetourExperienceDiagInformations = ({ rex }: RetourExperienceDiagInformationsProps) => {
  const leftInformations: Information[] = [
    { title: "Collectivité concernée", description: rex.collectivite_info },
    { title: "Climat actuel", description: rex.climat_actuel },
    { title: "Climat futur", description: rex.climat_futur },
  ];
  const rightInformations: Information[] = [
    { title: "Année de réalisation", description: rex.annee_realisation },
    { title: "Coûts", description: rex.cout_description },
    { title: "Financements", description: rex.financements },
  ];

  return (
    <div
      className={clsx(
        "flex flex-col gap-6 lg:flex-row lg:gap-7",
        "border border-solid border-dsfr-border-default-grey px-8 py-6",
      )}
    >
      <InformationColumn informations={leftInformations} />
      <SeparatorY />
      <InformationColumn informations={rightInformations} />
    </div>
  );
};
