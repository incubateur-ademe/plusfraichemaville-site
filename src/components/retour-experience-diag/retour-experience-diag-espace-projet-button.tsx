"use client";
import Button from "@codegouvfr/react-dsfr/Button";
import { useProjetsStore } from "@/src/stores/projets/provider";
import { PFMV_ROUTES } from "@/src/helpers/routes";

export const RetourExperienceDiagEspaceProjetButton = () => {
  const currentProjetId = useProjetsStore((state) => state.currentProjetId);

  if (currentProjetId) {
    return null;
  }

  return (
    <div className="mt-12 flex justify-center">
      <Button linkProps={{ href: PFMV_ROUTES.ESPACE_PROJET }}>
        Découvrir comment réaliser un diagnostic sur l’espace projet
      </Button>
    </div>
  );
};
