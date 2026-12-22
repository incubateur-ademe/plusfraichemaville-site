import { AideDecisionEtapeHistory } from "@/src/lib/strapi/queries/commonStrapiFilters";
import { AideDecisionEtapeWithHistory } from "@/src/lib/strapi/types/api/aide-decision-etape";

// Chaque niveau d'`etape_precedente` a ses propres champs : on ne garde que ceux utilisés pour l'historique.
type HistoryEtape = Pick<AideDecisionEtapeWithHistory, "nom" | "slug" | "image"> & {
  etape_precedente?: HistoryEtape | null;
};

export function getHistoryFromAideDecisionEtape(
  aideDecisionEtape: AideDecisionEtapeWithHistory,
  includeCurrentStep = false,
) {
  const history: AideDecisionEtapeHistory[] = [];
  let etapeParente: HistoryEtape | null | undefined = includeCurrentStep
    ? aideDecisionEtape
    : aideDecisionEtape.etape_precedente;
  while (etapeParente) {
    history.unshift(
      new AideDecisionEtapeHistory(<string>etapeParente.nom, <string>etapeParente.slug, etapeParente.image),
    );
    etapeParente = etapeParente.etape_precedente;
  }
  history.unshift(new AideDecisionEtapeHistory("Choix du type d'espace", ""));
  return history;
}
