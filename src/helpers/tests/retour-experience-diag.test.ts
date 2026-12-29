import { describe, expect, it } from "vitest";
import { removeContactsFromRexDiag } from "@/src/helpers/retour-experience-diag";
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
