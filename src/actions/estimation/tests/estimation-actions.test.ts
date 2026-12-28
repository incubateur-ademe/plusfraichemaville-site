import { beforeEach, describe, expect, it, vi } from "vitest";
import { RoleProjet } from "@/src/generated/prisma/client";
import { createEstimationAction } from "../create-estimation-action";
import { deleteEstimationAction } from "../delete-estimation-action";
import { deleteFicheSolutionInEstimationAction } from "../delete-fiche-solution-in-estimation-action";
import { updateEstimationMateriauxAction } from "../update-estimation-materiaux-action";
import {
  createEstimation,
  deleteEstimation,
  deleteFicheSolutionInEstimation,
  getEstimationById,
  updateEstimationMateriaux,
} from "@/src/lib/prisma/prismaEstimationQueries";
import { getFicheSolutionByIdsComplete } from "@/src/lib/strapi/queries/fichesSolutionsQueries";
import { CURRENT_USER_ID, mockCurrentUserRole, mockSession, PROJET_ID } from "@/src/tests/auth-helpers";

vi.mock("@/src/lib/prisma/prisma-analytics-queries");
vi.mock("@/src/lib/prisma/prisma-user-projet-queries");
vi.mock("@/src/lib/prisma/prismaEstimationQueries");
vi.mock("@/src/lib/strapi/queries/fichesSolutionsQueries");

const ESTIMATION = { id: 10, projet_id: PROJET_ID };

beforeEach(() => {
  mockSession();
  mockCurrentUserRole(RoleProjet.EDITEUR);
  vi.mocked(getEstimationById).mockResolvedValue(ESTIMATION as never);
});

describe("createEstimationAction", () => {
  it("crée l'estimation avec les fiches du CMS", async () => {
    const fiches = [{ documentId: "fiche" }];
    vi.mocked(getFicheSolutionByIdsComplete).mockResolvedValue(fiches as never);
    vi.mocked(createEstimation).mockResolvedValue(ESTIMATION as never);
    expect(await createEstimationAction(PROJET_ID, { ficheSolutionIds: ["fiche"] })).toEqual({
      type: "success",
      message: "ESTIMATION_CREATED",
      estimation: ESTIMATION,
    });
    expect(createEstimation).toHaveBeenCalledWith(PROJET_ID, fiches, CURRENT_USER_ID);
  });

  it("refuse une estimation sans fiche solution", async () => {
    expect(await createEstimationAction(PROJET_ID, { ficheSolutionIds: [] })).toEqual({
      type: "error",
      message: "PARSING_ERROR",
    });
    expect(createEstimation).not.toHaveBeenCalled();
  });
});

describe("deleteEstimationAction", () => {
  it("considère une estimation déjà supprimée comme un succès", async () => {
    vi.mocked(getEstimationById).mockResolvedValue(null);
    expect(await deleteEstimationAction(ESTIMATION.id)).toEqual({ type: "success", message: "ESTIMATION_DELETE" });
    expect(deleteEstimation).not.toHaveBeenCalled();
  });
});

describe("deleteFicheSolutionInEstimationAction", () => {
  it("renvoie l'estimation mise à jour", async () => {
    vi.mocked(deleteFicheSolutionInEstimation).mockResolvedValue(ESTIMATION as never);
    expect(await deleteFicheSolutionInEstimationAction(ESTIMATION.id, "fiche")).toMatchObject({
      type: "success",
      estimation: ESTIMATION,
    });
  });

  it("signale que l'estimation est supprimée avec sa dernière fiche", async () => {
    vi.mocked(deleteFicheSolutionInEstimation).mockResolvedValue(null as never);
    expect(await deleteFicheSolutionInEstimationAction(ESTIMATION.id, "fiche")).toEqual({
      type: "success",
      message: "ESTIMATION_DELETE",
      estimationDeleted: true,
    });
  });
});

describe("updateEstimationMateriauxAction", () => {
  const GLOBAL_PRICE = { fourniture: { min: 10, max: 20 }, entretien: { min: 1, max: 2 } };
  const DB_PRICE = {
    cout_min_investissement: 10,
    cout_max_investissement: 20,
    cout_min_entretien: 1,
    cout_max_entretien: 2,
  };

  it("enregistre une fiche sans matériaux, en gardant un coût saisi à 0", async () => {
    await updateEstimationMateriauxAction(ESTIMATION.id, {
      ficheSolutionId: "fiche",
      quantite: 5,
      coutInvestissementOverride: 0,
      globalPrice: GLOBAL_PRICE,
    });
    expect(updateEstimationMateriaux).toHaveBeenCalledWith(ESTIMATION.id, {
      ...DB_PRICE,
      fiche_solution_id: "fiche",
      quantite: 5,
      cout_investissement_override: 0,
      cout_entretien_override: null,
      estimation_materiaux: [],
    });
  });

  it("enregistre une fiche avec matériaux", async () => {
    await updateEstimationMateriauxAction(ESTIMATION.id, {
      ficheSolutionId: "fiche",
      estimationMateriaux: [{ materiauId: "a", quantite: 3, coutEntretienOverride: 7 }],
      globalPrice: GLOBAL_PRICE,
    });
    expect(updateEstimationMateriaux).toHaveBeenCalledWith(ESTIMATION.id, {
      ...DB_PRICE,
      fiche_solution_id: "fiche",
      quantite: null,
      cout_investissement_override: null,
      cout_entretien_override: null,
      estimation_materiaux: [
        { materiau_id: "a", quantite: 3, cout_investissement_override: null, cout_entretien_override: 7 },
      ],
    });
  });

  it.each([
    { ficheSolutionId: "fiche", quantite: -1 },
    { ficheSolutionId: "fiche", estimationMateriaux: [{ materiauId: "a", quantite: -1 }] },
  ])("refuse une quantité négative : %o", async (data) => {
    expect(await updateEstimationMateriauxAction(ESTIMATION.id, data)).toMatchObject({ message: "PARSING_ERROR" });
    expect(updateEstimationMateriaux).not.toHaveBeenCalled();
  });
});
