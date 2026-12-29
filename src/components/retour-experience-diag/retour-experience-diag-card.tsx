"use client";
import { RetourExperienceDiagnosticCardFields } from "@/src/lib/strapi/types/api/retour-experience-diagnostic";
import { useProjetsStore } from "@/src/stores/projets/provider";
import { RetourExperienceDiagCardEspaceProjet } from "@/src/components/retour-experience-diag/retour-experience-diag-card-espace-projet";
import { RetourExperienceDiagCardSiteVitrine } from "@/src/components/retour-experience-diag/retour-experience-diag-card-site-vitrine";

type RetourExperienceDiagCardProps = {
  rex?: RetourExperienceDiagnosticCardFields | null;
  className?: string;
};

export const RetourExperienceDiagCard = ({ rex, className }: RetourExperienceDiagCardProps) => {
  const projetId = useProjetsStore((state) => state.currentProjetId);
  if (!rex) return null;

  return projetId ? (
    <RetourExperienceDiagCardEspaceProjet rex={rex} className={className} />
  ) : (
    <RetourExperienceDiagCardSiteVitrine rex={rex} className={className} />
  );
};
