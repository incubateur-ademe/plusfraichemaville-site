import { beforeEach, describe, expect, it, vi } from "vitest";
import { RoleProjet } from "@/src/generated/prisma/client";
import { addAideAlreadySeenAction } from "../add-aide-already-seen-action";
import { addAideMoreInfoClickedAction } from "../add-aide-more-info-clicked-action";
import { addAnnuaireProjetClickedAction } from "../add-annuaire-projet-clicked-action";
import { addFicheDiagnosticSeenAction } from "../add-fiche-diagnostic-seen-action";
import {
  addAideAlreadySeenToUserProjet,
  addAideMoreInfoClickedToUserProjet,
  addAnnuaireInProgressProjetClickedToUserProjet,
  addAnnuaireRexProjetClickedToUserProjet,
  addFicheDiagnosticSeenToUserProjet,
} from "@/src/lib/prisma/prisma-user-projet-queries";
import { CURRENT_USER_ID, mockMemberships, mockSession, PROJET_ID } from "@/src/tests/auth-helpers";

vi.mock("@/src/lib/prisma/prisma-user-projet-queries");

const CASES = [
  {
    field: "aides_already_seen",
    value: 5,
    run: () => addAideAlreadySeenAction(CURRENT_USER_ID, PROJET_ID, 5),
    query: addAideAlreadySeenToUserProjet,
  },
  {
    field: "aides_more_info_clicked",
    value: 5,
    run: () => addAideMoreInfoClickedAction(CURRENT_USER_ID, PROJET_ID, 5),
    query: addAideMoreInfoClickedToUserProjet,
  },
  {
    field: "fiches_diagnostic_seen",
    value: "fiche",
    run: () => addFicheDiagnosticSeenAction(CURRENT_USER_ID, PROJET_ID, "fiche"),
    query: addFicheDiagnosticSeenToUserProjet,
  },
  {
    field: "annuaire_rex_projet_clicked",
    value: "rex",
    run: () => addAnnuaireProjetClickedAction(CURRENT_USER_ID, PROJET_ID, "rex", "rex"),
    query: addAnnuaireRexProjetClickedToUserProjet,
  },
  {
    field: "annuaire_in_progess_clicked",
    value: 7,
    run: () => addAnnuaireProjetClickedAction(CURRENT_USER_ID, PROJET_ID, 7, "in-progress"),
    query: addAnnuaireInProgressProjetClickedToUserProjet,
  },
];

describe.each(CASES)("préférence $field", ({ field, value, run, query }) => {
  const mockValues = (values: unknown[]) =>
    mockMemberships({ [CURRENT_USER_ID]: { role: RoleProjet.LECTEUR, [field]: values } });

  beforeEach(() => mockSession());

  it("enregistre une nouvelle valeur", async () => {
    mockValues([]);
    expect((await run()).type).toBe("success");
    expect(query).toHaveBeenCalledWith(CURRENT_USER_ID, PROJET_ID, value);
  });

  it("n'enregistre pas deux fois la même valeur", async () => {
    mockValues([value]);
    expect((await run()).type).toBe("success");
    expect(query).not.toHaveBeenCalled();
  });

  it("refuse un utilisateur sans lien avec le projet", async () => {
    mockMemberships({});
    expect(await run()).toMatchObject({ type: "error", message: "UNAUTHORIZED" });
    expect(query).not.toHaveBeenCalled();
  });
});

describe("addAnnuaireProjetClickedAction", () => {
  it.each([
    { id: "", type: "rex" as const },
    { id: 7, type: "rex" as const },
    { id: "abc", type: "in-progress" as const },
  ])("refuse l'identifiant invalide « $id » pour le type $type", async ({ id, type }) => {
    mockSession();
    mockMemberships({ [CURRENT_USER_ID]: { role: RoleProjet.LECTEUR } });
    expect(await addAnnuaireProjetClickedAction(CURRENT_USER_ID, PROJET_ID, id, type)).toMatchObject({
      message: "UNAUTHORIZED",
    });
  });
});
