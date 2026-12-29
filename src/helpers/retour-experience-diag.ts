import { RetourExperienceDiagnosticCardFields } from "@/src/lib/strapi/types/api/retour-experience-diagnostic";

// Les cartes sont des composants client : leurs props sont envoyées au navigateur même si elles ne sont pas affichées.
// Les contacts doivent donc être retirés côté serveur sur le site vitrine.
export const removeContactsFromRexDiag = (
  rex: RetourExperienceDiagnosticCardFields,
): RetourExperienceDiagnosticCardFields => ({ ...rex, contacts: undefined });
