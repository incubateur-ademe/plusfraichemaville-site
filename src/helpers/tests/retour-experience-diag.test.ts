import { describe, expect, it } from "vitest";
import { removeContactsFromFicheDiagnostic, removeContactsFromRexDiag } from "@/src/helpers/retour-experience-diag";
import { FicheDiagnostic } from "@/src/lib/strapi/types/api/fiche-diagnostic";
import { RetourExperienceDiagnosticCardFields } from "@/src/lib/strapi/types/api/retour-experience-diagnostic";

describe("removeContactsFromRexDiag", () => {
  it("retire les contacts et garde les autres champs", () => {
    const rex = {
      documentId: "rex-1",
      titre: "Diagnostic",
      lieu: "Reims",
      slug: "reims",
      image_principale: null,
      contacts: [{ email: "contact@example.com" }],
      lien_rex_diagnostics: [],
    } as unknown as RetourExperienceDiagnosticCardFields;

    const result = removeContactsFromRexDiag(rex);

    expect(JSON.stringify(result)).not.toContain("contact@example.com");
    expect(result).toMatchObject({ documentId: "rex-1", titre: "Diagnostic", lieu: "Reims", slug: "reims" });
  });
});

describe("removeContactsFromFicheDiagnostic", () => {
  it("retire les contacts des REX de la fiche et de ses fiches associées", () => {
    const makeLiens = (email: string) => [
      { documentId: "lien-1", retour_experience_diagnostic: { titre: "REX", contacts: [{ email }] } },
      { documentId: "lien-2", retour_experience_diagnostic: null },
    ];
    const fiche = {
      titre: "Fiche",
      lien_rex_diagnostics: makeLiens("fiche@example.com"),
      fiches_diagnostics_associees: [{ titre: "Associée", lien_rex_diagnostics: makeLiens("associee@example.com") }],
    } as unknown as FicheDiagnostic;

    const result = removeContactsFromFicheDiagnostic(fiche);

    expect(JSON.stringify(result)).not.toContain("@example.com");
    expect(result.titre).toBe("Fiche");
    expect(result.lien_rex_diagnostics[0].retour_experience_diagnostic?.titre).toBe("REX");
    expect(result.lien_rex_diagnostics[1].retour_experience_diagnostic).toBeNull();
    expect(result.fiches_diagnostics_associees[0].titre).toBe("Associée");
  });
});
