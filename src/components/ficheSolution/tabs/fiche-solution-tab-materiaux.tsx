import Image from "next/image";
import CmsRichText from "@/src/components/common/CmsRichText";
import entretienIcon from "../../../../public/images/fiches-solutions/entretien.svg";
import { getStrapiImageUrl, STRAPI_IMAGE_KEY_SIZE } from "@/src/lib/strapi/strapiClient";
import { getUniteCoutFromCode } from "@/src/helpers/cout/cout-common";
import { formatNumberWithSpaces } from "@/src/helpers/common";
import { FicheSolution } from "@/src/lib/strapi/types/api/fiche-solution";
import FicheSolutionMateriauxEstimationIncentive from "@/src/components/ficheSolution/fiche-solution-materiaux-estimation-incentive";
import clsx from "clsx";

export default function FicheSolutionTabMateriaux({ ficheSolution: ficheSolution }: { ficheSolution: FicheSolution }) {
  const ficheAttributes = ficheSolution;
  const displayEntretienPanel =
    ficheAttributes.cout_minimum_entretien != null && ficheAttributes.cout_maximum_entretien != null;

  return (
    <>
      {ficheAttributes.materiaux && ficheAttributes.materiaux.length > 0 ? (
        <ul className="flex list-none flex-col gap-10 !pl-0">
          {ficheAttributes.materiaux.map((mat) => (
            <li key={mat.titre}>
              <div className={"items flex flex-col justify-between gap-1 md:flex-row md:gap-8"}>
                <div className="relative hidden min-h-28 w-28 flex-none self-stretch md:flex">
                  <Image
                    fill
                    sizes="30vw"
                    src={getStrapiImageUrl(mat.image, STRAPI_IMAGE_KEY_SIZE.small)}
                    alt=""
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="grow text-dsfr-text-title-grey">
                  <h3 className="fr-h3">{mat.titre}</h3>
                  <CmsRichText label={mat.description} className="text-sm" />
                </div>
                <div
                  className={clsx(
                    "flex flex-none flex-col justify-center bg-dsfr-background-contrast-cumuls p-6",
                    "text-dsfr-text-mention-grey md:w-60",
                  )}
                >
                  {mat.cout_minimum_fourniture != null && mat.cout_maximum_fourniture != null ? (
                    <>
                      <div>
                        <b>{`${formatNumberWithSpaces(mat.cout_minimum_fourniture)} - ${formatNumberWithSpaces(
                          mat.cout_maximum_fourniture,
                        )} € `}</b>
                        HT / {getUniteCoutFromCode(mat.cout_unite).unitLabel}
                      </div>
                      <div className="text-sm ">(fourniture et pose)</div>
                    </>
                  ) : (
                    <div className="text-sm">Information de coût non disponible</div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mb-4 text-dsfr-text-title-grey">Aucun matériau n{"'"}a été renseigné pour cette fiche</div>
      )}
      {displayEntretienPanel && (
        <>
          <div className={"mt-10 flex flex-col justify-between gap-1 md:flex-row md:gap-8"}>
            <div className="relative hidden h-28 w-28 flex-none md:flex">
              <Image fill src={entretienIcon} alt="" sizes="80vw" />
            </div>
            <div className="grow text-dsfr-text-title-grey">
              <h3 className="fr-h3">Coût d'entretien</h3>
              {ficheAttributes.cout_entretien_description && (
                <div className="flex grow text-sm">
                  <CmsRichText label={ficheAttributes.cout_entretien_description} />
                </div>
              )}
            </div>
            <div
              className={
                "flex flex-none flex-col bg-dsfr-background-contrast-cumuls p-6 text-dsfr-text-mention-grey md:w-60"
              }
            >
              <div>
                <b>{`${formatNumberWithSpaces(ficheAttributes.cout_minimum_entretien)} - 
                ${formatNumberWithSpaces(ficheAttributes.cout_maximum_entretien)} € `}</b>
                HT / {getUniteCoutFromCode(ficheAttributes.cout_entretien_unite).unitLabel}{" "}
              </div>
              <div className="text-sm">par an</div>
            </div>
          </div>
        </>
      )}
      <FicheSolutionMateriauxEstimationIncentive ficheId={ficheSolution.documentId} />
    </>
  );
}
