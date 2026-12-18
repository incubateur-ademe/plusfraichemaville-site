"use client";
import Button from "@codegouvfr/react-dsfr/Button";
import { useProjetsStore } from "@/src/stores/projets/provider";
import { PFMV_ROUTES } from "@/src/helpers/routes";

export const FicheDiagnosticVoirToutesButton = () => {
  const currentProjetId = useProjetsStore((state) => state.currentProjetId);

  if (!currentProjetId) {
    return null;
  }

  return (
    <Button
      className="mt-6"
      linkProps={{ href: PFMV_ROUTES.ESPACE_PROJET_DIAGNOSTIC_PRESTATION_LISTE(currentProjetId) }}
    >
      Voir toutes les fiches diagnostics
    </Button>
  );
};
