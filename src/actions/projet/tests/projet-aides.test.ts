import { beforeEach, describe, expect, it, vi } from "vitest";
import { RoleProjet } from "@/src/generated/prisma/client";
import { addAideInProjetAction } from "../add-aide-in-projet-action";
import { deleteAideInProjetAction } from "../delete-aide-in-projet-action";
import { TypeAidesTerritoiresAide } from "@/src/components/financement/types";
import { fetchAideFromAidesTerritoiresById } from "@/src/lib/aidesTerritoires/fetch";
import { addAideInProjet, deleteAideInProjet } from "@/src/lib/prisma/prisma-projet-aides-queries";
import { upsertAide } from "@/src/lib/prisma/prismaAideQueries";
import {
  CURRENT_USER_ID,
  makePrismaError,
  mockCurrentUserRole,
  mockSession,
  PROJET_ID,
} from "@/src/tests/auth-helpers";

vi.mock("@/src/lib/aidesTerritoires/fetch");
vi.mock("@/src/lib/prisma/prisma-analytics-queries");
vi.mock("@/src/lib/prisma/prisma-projet-aides-queries");
vi.mock("@/src/lib/prisma/prisma-user-projet-queries");
vi.mock("@/src/lib/prisma/prismaAideQueries");

beforeEach(() => {
  mockSession();
  mockCurrentUserRole(RoleProjet.EDITEUR);
});

describe("addAideInProjetAction", () => {
  const AIDE = {
    id: 5,
    name: "Aide",
    financers: ["ADEME"],
    submission_deadline: "2026-06-30",
    aid_types_full: [{ group: { name: "Aide financière" } }],
  };

  it("enregistre l'aide puis la relie au projet", async () => {
    vi.mocked(fetchAideFromAidesTerritoiresById).mockResolvedValue(AIDE as never);
    vi.mocked(upsertAide).mockResolvedValue({ id: 50 } as never);

    expect(await addAideInProjetAction(PROJET_ID, 5)).toMatchObject({ type: "success", message: "PROJET_AIDE_ADDED" });
    expect(upsertAide).toHaveBeenCalledWith({
      aideTerritoireId: 5,
      name: "Aide",
      financers: ["ADEME"],
      submission_deadline: new Date("2026-06-30"),
      type: TypeAidesTerritoiresAide.financement,
    });
    expect(addAideInProjet).toHaveBeenCalledWith(PROJET_ID, 50, CURRENT_USER_ID);
  });

  it("accepte une aide sans date limite", async () => {
    vi.mocked(fetchAideFromAidesTerritoiresById).mockResolvedValue({ ...AIDE, submission_deadline: null } as never);
    vi.mocked(upsertAide).mockResolvedValue({ id: 50 } as never);
    await addAideInProjetAction(PROJET_ID, 5);
    expect(upsertAide).toHaveBeenCalledWith(expect.objectContaining({ submission_deadline: null }));
  });

  it("renvoie une erreur si l'aide n'existe plus chez Aides Territoires", async () => {
    vi.mocked(fetchAideFromAidesTerritoiresById).mockResolvedValue(null);
    expect(await addAideInProjetAction(PROJET_ID, 5)).toEqual({ type: "error", message: "TECHNICAL_ERROR" });
    expect(upsertAide).not.toHaveBeenCalled();
  });
});

describe("deleteAideInProjetAction", () => {
  it("considère une aide déjà supprimée comme un succès", async () => {
    vi.mocked(deleteAideInProjet).mockRejectedValue(makePrismaError("P2025"));
    expect(await deleteAideInProjetAction(PROJET_ID, 5)).toEqual({
      type: "success",
      message: "PROJET_AIDE_DELETED",
      projetAide: null,
    });
  });
});
