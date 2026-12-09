"use client";
import { MouseEvent } from "react";
import Image from "next/image";
import Card from "@codegouvfr/react-dsfr/Card";
import Tag from "@codegouvfr/react-dsfr/Tag";
import { getStrapiImageUrl, STRAPI_IMAGE_KEY_SIZE } from "@/src/lib/strapi/strapiClient";
import { getDelaiTravauxFiche } from "@/src/helpers/delaiTravauxFiche";
import { getCoutFiche } from "@/src/helpers/cout/cout-fiche-solution";
import { formatNumberWithSpaces, ICON_COLOR_FICHE_DIAGNOSTIC, TypeFiche } from "@/src/helpers/common";
import { GenericSaveFiche } from "../common/generic-save-fiche";
import { FicheDiagnostic } from "@/src/lib/strapi/types/api/fiche-diagnostic";
import { useModalStore } from "@/src/stores/modal/provider";
import { getEchellesSpatialesByFicheDiagnostic } from "@/src/helpers/ficheDiagnostic/echelle-spatiale-diagnostic";
import { getEchellesThermiquesByFicheDiagnostic } from "@/src/helpers/ficheDiagnostic/echelle-thermique-diagnostic";
import { useProjetsStore } from "@/src/stores/projets/provider";
import { PFMV_ROUTES } from "@/src/helpers/routes";
import { FicheDiagnosticCardInfoRow } from "./fiche-diagnostic-card-info-row";
import { DiagnosticBadge } from "@/src/components/fiche-diagnostic/diagnostic-badge";

type FicheDiagnosticCardProps = {
  ficheDiagnostic: FicheDiagnostic;
  displayAllInfos?: boolean;
  openModalOnClick?: boolean;
};

export const FicheDiagnosticCard = ({
  ficheDiagnostic,
  displayAllInfos = true,
  openModalOnClick = false,
}: FicheDiagnosticCardProps) => {
  const currentProjetId = useProjetsStore((state) => state.currentProjetId);
  const setCurrentFicheDiagnostic = useModalStore((state) => state.setCurrentFicheDiagnostic);
  const { cout_min: coutMin, cout_max: coutMax, delai_min: delaiMin, delai_max: delaiMax } = ficheDiagnostic;

  const delai = getDelaiTravauxFiche(TypeFiche.diagnostic, delaiMin, delaiMax);
  const cout = getCoutFiche(TypeFiche.diagnostic, coutMin, coutMax);
  const tags = [
    ...getEchellesThermiquesByFicheDiagnostic(ficheDiagnostic),
    ...getEchellesSpatialesByFicheDiagnostic(ficheDiagnostic),
  ];

  const onClickCard = (e: MouseEvent<HTMLAnchorElement>) => {
    if (openModalOnClick && currentProjetId) {
      e.preventDefault();
      setCurrentFicheDiagnostic(ficheDiagnostic);
    }
  };

  return (
    <div className="relative h-auto w-[17.5rem]">
      <Card
        badge={<DiagnosticBadge />}
        className="h-full"
        size="small"
        enlargeLink
        title={ficheDiagnostic.titre}
        linkProps={{
          href: currentProjetId
            ? PFMV_ROUTES.ESPACE_PROJET_FICHE_DIAGNOSTIC(currentProjetId, ficheDiagnostic.slug)
            : PFMV_ROUTES.SURCHAUFFE_URBAINE_FICHE_DIAGNOSTIC(ficheDiagnostic.slug),
          onClick: onClickCard,
        }}
        imageComponent={
          <Image
            src={getStrapiImageUrl(ficheDiagnostic.image_icone, STRAPI_IMAGE_KEY_SIZE.medium)}
            alt=""
            width={130}
            height={130}
            className="!aspect-auto !size-28 !object-contain"
            unoptimized
          />
        }
        start={
          tags.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Tag key={tag.label} small className="!mb-0 bg-dsfr-background-contrast-yellow-tournesol">
                  {tag.label}
                </Tag>
              ))}
            </div>
          )
        }
        desc={ficheDiagnostic.nom_scientifique}
        end={
          displayAllInfos && (
            <>
              <FicheDiagnosticCardInfoRow
                label="Durée du diagnostic"
                value={`de ${delaiMin} à ${delaiMax} mois`}
                icons={delai?.icons(ICON_COLOR_FICHE_DIAGNOSTIC)}
              />
              <FicheDiagnosticCardInfoRow
                label="Coût"
                value={`de ${formatNumberWithSpaces(coutMin)} à ${formatNumberWithSpaces(coutMax)} €`}
                icons={cout?.icons(ICON_COLOR_FICHE_DIAGNOSTIC)}
              />
            </>
          )
        }
        classes={{
          root: "fr-card--no-icon",
          img: "flex h-28 items-center justify-center bg-dsfr-background-alt-yellow-tournesol",
          content: "!pb-20",
          title: "!text-xl !leading-7",
          desc: "!text-xs !leading-5",
          end: "justify-end",
        }}
      />
      <div className="absolute inset-x-6 bottom-6">
        <GenericSaveFiche
          id={ficheDiagnostic.documentId}
          type={TypeFiche.diagnostic}
          variant="secondary-square"
          classNameButton="!w-full !rounded-none"
        />
      </div>
    </div>
  );
};
