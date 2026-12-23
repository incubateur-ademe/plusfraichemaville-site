import { beforeEach, describe, expect, it, vi } from "vitest";
import { addFichesSolutionsToEstimationAction } from "../add-fiches-solutions-to-estimation-action";
import { InvitationStatus, RoleProjet } from "@/src/generated/prisma/client";
import { auth } from "@/src/lib/next-auth/auth";
import { getUserProjet } from "@/src/lib/prisma/prisma-user-projet-queries";
import { addFichesSolutionsToEstimation, getEstimationById } from "@/src/lib/prisma/prismaEstimationQueries";

vi.mock("@/src/lib/next-auth/auth", () => ({ auth: vi.fn() }));
vi.mock("@/src/lib/sentry/sentryCustomMessage", () => ({ captureError: vi.fn(), customCaptureException: vi.fn() }));
vi.mock("@/src/lib/prisma/prisma-user-projet-queries", () => ({ getUserProjet: vi.fn(), getOtherAdmins: vi.fn() }));
vi.mock("@/src/lib/prisma/prismaEstimationQueries", () => ({
  addFichesSolutionsToEstimation: vi.fn(),
  getEstimationById: vi.fn(),
}));
vi.mock("@/src/lib/strapi/queries/fichesSolutionsQueries", () => ({ getFicheSolutionByIdsComplete: vi.fn() }));
vi.mock("@/src/lib/prisma/prisma-analytics-queries", () => ({ createAnalytic: vi.fn() }));

const ESTIMATION = { id: 10, projet_id: 1 };
const DATA = { ficheSolutionIds: ["fiche"] };

const mockRole = (role: RoleProjet) =>
  vi.mocked(getUserProjet).mockResolvedValue({ role, invitation_status: InvitationStatus.ACCEPTED } as never);

describe("addFichesSolutionsToEstimationAction", () => {
  beforeEach(() => {
    vi.mocked(auth).mockResolvedValue({ user: { id: "user" } } as never);
    vi.mocked(getEstimationById).mockResolvedValue(ESTIMATION as never);
    vi.mocked(addFichesSolutionsToEstimation).mockResolvedValue(ESTIMATION as never);
  });

  it("refuse un utilisateur non connecté", async () => {
    vi.mocked(auth).mockResolvedValue(null);
    expect(await addFichesSolutionsToEstimationAction(10, DATA)).toMatchObject({ message: "UNAUTHENTICATED" });
    expect(addFichesSolutionsToEstimation).not.toHaveBeenCalled();
  });

  it("refuse un utilisateur extérieur au projet", async () => {
    vi.mocked(getUserProjet).mockResolvedValue(null);
    expect(await addFichesSolutionsToEstimationAction(10, DATA)).toMatchObject({
      type: "error",
      message: "PROJET_UPDATE_UNAUTHORIZED",
    });
    expect(addFichesSolutionsToEstimation).not.toHaveBeenCalled();
  });

  it("refuse un lecteur du projet", async () => {
    mockRole(RoleProjet.LECTEUR);
    expect(await addFichesSolutionsToEstimationAction(10, DATA)).toMatchObject({
      message: "PROJET_UPDATE_UNAUTHORIZED",
    });
    expect(addFichesSolutionsToEstimation).not.toHaveBeenCalled();
  });

  it("refuse des données invalides", async () => {
    mockRole(RoleProjet.EDITEUR);
    expect(await addFichesSolutionsToEstimationAction(10, { ficheSolutionIds: [] })).toMatchObject({
      message: "PARSING_ERROR",
    });
    expect(addFichesSolutionsToEstimation).not.toHaveBeenCalled();
  });

  it("ajoute les fiches pour un éditeur, en vérifiant ses droits sur le projet de l'estimation", async () => {
    mockRole(RoleProjet.EDITEUR);
    expect(await addFichesSolutionsToEstimationAction(10, DATA)).toMatchObject({ type: "success" });
    expect(getUserProjet).toHaveBeenCalledWith("user", ESTIMATION.projet_id);
  });
});
