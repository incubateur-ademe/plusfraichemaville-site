"use client";
import { PFMV_ROUTES } from "@/src/helpers/routes";
import { useSession } from "next-auth/react";
import { useProjetsStore } from "@/src/stores/projets/provider";
import { updateFichesProjetAction } from "@/src/actions/projets/update-fiches-projet-action";
import { notifications } from "@/src/components/common/notifications";
import { TypeFiche, TypeUpdate } from "@/src/helpers/common";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createModal } from "@codegouvfr/react-dsfr/Modal";
import { ModalSaveEstimationAuthenticatedOutsideProjet } from "@/src/components/common/generic-save-fiche/generic-save-estimation-modal-authenticated-outside-projet";
import { trackEvent } from "@/src/helpers/matomo/track-matomo";
import { MATERIAUX_TO_ESPACE_PROJET } from "@/src/helpers/matomo/matomo-tags";
import Tile from "@codegouvfr/react-dsfr/Tile";
import clsx from "clsx";

export default function FicheSolutionMateriauxEstimationIncentive({ ficheId }: { ficheId: string }) {
  const { status } = useSession();
  const currentProjetId = useProjetsStore((state) => state.currentProjetId);
  const addOrUpdateProjet = useProjetsStore((state) => state.addOrUpdateProjet);
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const modal = createModal({
    id: `fs-estimation-modal-${ficheId}`,
    isOpenedByDefault: false,
  });

  const handleEstimerClick = async () => {
    trackEvent(MATERIAUX_TO_ESPACE_PROJET);
    if (status === "unauthenticated") {
      router.push(PFMV_ROUTES.CONNEXION);
      return;
    }

    if (currentProjetId) {
      setIsSubmitting(true);
      const update = await updateFichesProjetAction({
        projetId: currentProjetId,
        ficheId: ficheId,
        typeFiche: TypeFiche.solution,
        typeUpdate: TypeUpdate.add,
      });
      if (update.projet) {
        addOrUpdateProjet(update.projet);
      }
      if (update.type === "success") {
        router.push(PFMV_ROUTES.ESPACE_PROJET_LISTE_ESTIMATION(currentProjetId));
      } else {
        notifications(update.type, update.message);
      }
      setIsSubmitting(false);
    } else {
      modal.open();
    }
  };

  return (
    <>
      <Tile
        orientation="horizontal"
        small
        enlargeLinkOrButton
        title="Estimez le coût des solutions choisies pour votre projet directement dans votre espace"
        titleAs="h3"
        detail="Estimer le budget pour mon projet"
        buttonProps={{ onClick: handleEstimerClick }}
        disabled={isSubmitting}
        imageUrl="/images/espace-projet-incentive/icons/estimation.svg"
        imageAlt=""
        classes={{
          button:
            "hover:!bg-dsfr-background-contrast-blue-france-hover active:!bg-dsfr-background-alt-blue-cumulus-active",
        }}
        className={clsx(
          "!bg-dsfr-background-contrast-info hover:!bg-dsfr-background-contrast-blue-france-hover",
          "active:!bg-dsfr-background-alt-blue-cumulus-active",
          "mt-8 max-w-2xl",
        )}
      />
      <ModalSaveEstimationAuthenticatedOutsideProjet modal={modal} type={TypeFiche.solution} id={ficheId} />
    </>
  );
}
