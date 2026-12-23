import { Hidden } from "@/src/components/common/hidden";
import clsx from "clsx";
import { ProjetWithPublicRelations } from "@/src/lib/prisma/prismaCustomTypes";
import Badge from "@codegouvfr/react-dsfr/Badge";
import { getRegionLabelForProjet } from "@/src/helpers/regions";
import { AnnuaireContact } from "@/src/components/annuaire/types";
import Tag from "@codegouvfr/react-dsfr/Tag";
import { getOldestAdmin } from "../../liste-projets/helpers";
import { AnnuaireContactCard } from "../contacts/annuaire-contact-card";
import { useProjetsStore } from "@/src/stores/projets/provider";

import { userProjetToAnnuaireContact } from "@/src/components/annuaire/helpers";
import { selectDefinedEspaceByCode } from "@/src/helpers/type-espace-filter";
import { AnnuaireSidePanelTracking } from "./annuaire-side-panel-tracking";

export const AnnuaireInProgressProjetContent = ({ data }: { data: ProjetWithPublicRelations }) => {
  const currentProjetId = useProjetsStore((state) => state.currentProjetId);
  const regionLabel = getRegionLabelForProjet(data);
  const user = getOldestAdmin(data);
  const contact: AnnuaireContact | null = user ? userProjetToAnnuaireContact(user) : null;

  return (
    <>
      <div
        className={clsx(
          "flex w-full flex-col bg-dsfr-background-alt-blue-france text-dsfr-text-title-grey" +
            "min-h-[11.5rem] px-5 pb-4 pt-2",
        )}
      >
        <AnnuaireSidePanelTracking type="in-progress" name={data.nom} clickedProjetId={data.id} />
        <div className="flex items-center justify-between">
          <Badge small noIcon className="!mb-0 !bg-pfmv-navy !text-dsfr-background-alt-blue-france">
            Projet en cours
          </Badge>
          {selectDefinedEspaceByCode(data.type_espace) && (
            <Tag small className="!m-0 h-fit">
              {selectDefinedEspaceByCode(data.type_espace)?.label}
            </Tag>
          )}
        </div>
        <div className="mb-2 mt-2 text-lg font-bold">{data.nom}</div>
        <section className="mb-10 flex flex-row gap-1 text-sm">
          <i className="ri-map-pin-line fr-icon--sm mr-1" aria-hidden="true" />
          <Hidden accessible>Localisation : </Hidden>
          {data.collectivite.nom}
        </section>
        <div className="mt-auto flex flex-row items-center justify-between gap-1">
          <Tag small className="!m-0 h-fit">
            {regionLabel}
          </Tag>
        </div>
      </div>
      {contact && (
        <div className="p-5">
          <h2 className="text-xl font-bold text-pfmv-navy">Contact</h2>
          <AnnuaireContactCard
            contact={contact}
            projetId={currentProjetId}
            className="mb-4"
            showContactProjet={false}
          />
        </div>
      )}
    </>
  );
};
