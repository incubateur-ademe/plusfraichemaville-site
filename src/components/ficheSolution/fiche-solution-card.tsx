"use client";

import Image from "next/image";
import clsx from "clsx";
import Card from "@codegouvfr/react-dsfr/Card";
import { useParams } from "next/navigation";
import { GenericSaveFiche } from "../common/generic-save-fiche";
import {
  FicheSolutionCardData,
  FicheSolutionSmallCardData,
  isFicheSolutionCardData,
} from "@/src/lib/strapi/types/api/fiche-solution";
import { TypeFiche } from "@/src/helpers/common";
import { getTypeSolutionFromCode } from "@/src/helpers/type-fiche-solution";
import { PFMV_ROUTES } from "@/src/helpers/routes";
import { getStrapiImageUrl, STRAPI_IMAGE_KEY_SIZE } from "@/src/lib/strapi/strapiClient";
import { SolutionBadge } from "@/src/components/ficheSolution/solution-badge";
import { FicheSolutionCardInfos } from "@/src/components/ficheSolution/fiche-solution-card-infos";

export type FicheSolutionCardProps = {
  // Une fiche « small » (sans coûts ni délais) ne permet pas d'afficher les informations détaillées.
  ficheSolution: FicheSolutionCardData | FicheSolutionSmallCardData;
  titleHeadingLevel?: "h2" | "h3" | "h4" | "h5" | "h6";
  extraUrlParams?: { param: string; value: string }[];
  className?: string;
  withoutModal?: boolean;
  displayAllInfos?: boolean;
};

export default function FicheSolutionCard({
  ficheSolution,
  extraUrlParams,
  titleHeadingLevel = "h3",
  className,
  withoutModal,
  displayAllInfos = true,
}: FicheSolutionCardProps) {
  const { projetId } = useParams();
  const typeSolution = getTypeSolutionFromCode(ficheSolution.type_solution);

  let url = projetId
    ? PFMV_ROUTES.ESPACE_PROJET_FICHES_SOLUTIONS_LISTE_FICHE_SOLUTION(+projetId, ficheSolution.slug)
    : `${PFMV_ROUTES.FICHES_SOLUTIONS}/${ficheSolution.slug}`;
  url = extraUrlParams ? url + "?" + extraUrlParams.map((param) => `${param.param}=${param.value}`).join("&") : url;

  return (
    <div className={clsx("relative h-auto w-[17.5rem]", className)}>
      <Card
        className="h-full"
        badge={<SolutionBadge />}
        title={ficheSolution.titre}
        size="small"
        titleAs={titleHeadingLevel}
        start={typeSolution?.tag}
        desc={ficheSolution.description_courte}
        end={
          displayAllInfos &&
          isFicheSolutionCardData(ficheSolution) && <FicheSolutionCardInfos ficheSolution={ficheSolution} />
        }
        imageComponent={
          <Image
            width={450}
            height={300}
            className="!h-[8rem] w-full object-cover"
            src={getStrapiImageUrl(ficheSolution.image_principale, STRAPI_IMAGE_KEY_SIZE.medium)}
            alt=""
            unoptimized
          />
        }
        enlargeLink
        linkProps={{ href: url, prefetch: false }}
        classes={{
          root: "fr-card--no-icon",
          content: "!pb-20",
          end: !displayAllInfos ? "hidden" : "",
          title: "!fr-h6",
        }}
      />
      <div className="absolute inset-x-6 bottom-6">
        <GenericSaveFiche
          id={ficheSolution.documentId}
          type={TypeFiche.solution}
          withoutModal={withoutModal}
          variant="secondary-square"
          classNameButton="!w-full !rounded-none"
        />
      </div>
    </div>
  );
}
