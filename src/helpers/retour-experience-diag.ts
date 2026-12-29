import { FicheDiagnostic, FicheDiagnosticCardData } from "@/src/lib/strapi/types/api/fiche-diagnostic";

// Les cartes sont des composants client : leurs props sont envoyées au navigateur même si elles ne sont pas affichées.
// Les contacts doivent donc être retirés côté serveur sur le site vitrine.
export const removeContactsFromRexDiag = <T extends { contacts?: unknown[] | null }>(rex: T): T => ({
  ...rex,
  contacts: [],
});

const removeContactsFromLiensRexDiag = (
  liens: FicheDiagnosticCardData["lien_rex_diagnostics"],
): FicheDiagnosticCardData["lien_rex_diagnostics"] =>
  liens.map((lien) => ({
    ...lien,
    retour_experience_diagnostic:
      lien.retour_experience_diagnostic && removeContactsFromRexDiag(lien.retour_experience_diagnostic),
  }));

// Retire les contacts des REX liés à la fiche, et de ceux liés à ses fiches associées.
export const removeContactsFromFicheDiagnostic = (fiche: FicheDiagnostic): FicheDiagnostic => ({
  ...fiche,
  lien_rex_diagnostics: removeContactsFromLiensRexDiag(fiche.lien_rex_diagnostics),
  fiches_diagnostics_associees: fiche.fiches_diagnostics_associees.map((ficheAssociee) => ({
    ...ficheAssociee,
    lien_rex_diagnostics: removeContactsFromLiensRexDiag(ficheAssociee.lien_rex_diagnostics),
  })),
});
