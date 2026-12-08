import Image from "next/image";
import clsx from "clsx";
import { FicheSolution } from "@/src/lib/strapi/types/api/fiche-solution";
import { getStrapiImageUrl, STRAPI_IMAGE_KEY_SIZE } from "@/src/lib/strapi/strapiClient";
import { getTypeSolutionFromCode } from "@/src/helpers/type-fiche-solution";
import { TypeFiche } from "@/src/helpers/common";
import { isEmpty } from "@/src/helpers/listUtils";
import { getFullUrl, PFMV_ROUTES } from "@/src/helpers/routes";
import CmsRichText from "@/src/components/common/CmsRichText";
import { PublishInformation } from "@/src/components/common/publish-information";
import { GenericSaveFiche } from "@/src/components/common/generic-save-fiche";
import { CopyUrlLink } from "@/src/components/common/copy-url-link";
import { SolutionBadge } from "@/src/components/ficheSolution/solution-badge";
import { FicheSolutionCardInfos } from "@/src/components/ficheSolution/fiche-solution-card-infos";

export const FicheSolutionHeader = ({ ficheSolution }: { ficheSolution: FicheSolution }) => {
  const typeSolution = getTypeSolutionFromCode(ficheSolution.type_solution);

  return (
    <div className="bg-dsfr-background-contrast-cumuls">
      <div className="fr-container fr-pt-4w fr-pb-6w">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm uppercase">
            <SolutionBadge className="mb-0" />
            <span className="text-dsfr-text-mention-grey">Fiche méthode</span>
          </div>
          <CopyUrlLink url={getFullUrl(PFMV_ROUTES.FICHE_SOLUTION(ficheSolution.slug))} />
        </div>
        <div className="flex flex-col justify-between gap-16 md:flex-row">
          <div className="flex flex-col">
            <div className="flex gap-6">
              <div
                className={clsx(
                  "relative hidden h-36 w-40 shrink-0 md:block",
                  "border border-dsfr-border-default-blue-france bg-dsfr-background-default-grey",
                )}
              >
                <Image
                  fill
                  sizes="10rem"
                  src={getStrapiImageUrl(ficheSolution.image_principale, STRAPI_IMAGE_KEY_SIZE.medium)}
                  alt=""
                  className="object-cover"
                  unoptimized
                />
              </div>
                <hgroup>
                  <h1 className="fr-h1 mb-6">{ficheSolution.titre}</h1>
                  {ficheSolution.description_courte && (
                    <p className="mb-1 text-xl">{ficheSolution.description_courte}</p>
                  )}
                  <PublishInformation
                    updatedAt={ficheSolution.updatedAt}
                    className="text-sm text-dsfr-text-mention-grey"
                  />
                </hgroup>
              </div>
            {ficheSolution.description && (
              <CmsRichText label={ficheSolution.description} className="fr-text--lg mt-8 text-dsfr-text-title-grey" />
            )}
            <div className="mt-auto pt-6">
              <GenericSaveFiche id={ficheSolution.documentId} type={TypeFiche.solution} variant="primary-square" />
            </div>
          </div>
          <div
            className={clsx(
              "h-fit shrink-0 border border-dsfr-border-default-blue-france bg-dsfr-background-default-grey",
              "fr-p-3w md:w-72",
            )}
          >
            {typeSolution && <div className="mb-3">{typeSolution.tag}</div>}
            <FicheSolutionCardInfos ficheSolution={ficheSolution} />
            {!isEmpty(ficheSolution.cobenefices) && (
              <div className="border-0 border-t border-solid border-dsfr-border-default-grey pt-3">
                <div className="mb-3 text-sm text-dsfr-text-mention-grey">Co-bénéfices</div>
                <ul className="m-0 flex list-none flex-col gap-3 !p-0">
                  {ficheSolution.cobenefices?.map((cobenefice) => (
                    <li key={cobenefice.documentId} className="flex items-center gap-4 p-0">
                      <Image
                        width={50}
                        height={50}
                        src={`/images/cobenefices/${cobenefice.icone || "cobenefice-blank"}.svg`}
                        className="shrink-0"
                        alt=""
                      />
                      <span className="text-dsfr-text-mention-grey">{cobenefice.description}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
