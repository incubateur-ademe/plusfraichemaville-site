"use client";
import Button from "@codegouvfr/react-dsfr/Button";
import { useProjetsStore } from "@/src/stores/projets/provider";
import { PFMV_ROUTES } from "@/src/helpers/routes";

export const FicheDiagnosticVoirPlusRexButton = () => {
  const setCurrentProjetId = useProjetsStore((state) => state.setCurrentProjetId);

  return (
    <Button
      className="mt-6"
      linkProps={{ href: PFMV_ROUTES.RETOURS_EXPERIENCE_DIAGNOSTIC, onClick: () => setCurrentProjetId(null) }}
    >
      Voir plus de diagnostics réalisés
    </Button>
  );
};
