import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { GET } from "../route";
import { FicheType, InvitationStatus, RoleProjet } from "@/src/generated/prisma/client";
import { getUserProjet, updateUserProjetAidesFsUnselected } from "@/src/lib/prisma/prisma-user-projet-queries";
import { getProjetWithRelationsById } from "@/src/lib/prisma/prismaProjetQueries";

vi.mock("next-auth", () => ({ getServerSession: vi.fn() }));
vi.mock("@/src/lib/next-auth/auth", () => ({ authOptions: {} }));
vi.mock("@/src/lib/sentry/sentryCustomMessage", () => ({ captureError: vi.fn(), customCaptureException: vi.fn() }));
vi.mock("@/src/lib/aidesTerritoires/fetch", () => ({ searchAidesFromAidesTerritoires: vi.fn() }));
vi.mock("@/src/lib/strapi/queries/fichesSolutionsQueries", () => ({ getFicheSolutionByIds: vi.fn() }));
vi.mock("@/src/lib/prisma/prismaCollectiviteQueries", () => ({ getCollectiviteById: vi.fn() }));
vi.mock("@/src/lib/prisma/prismaProjetQueries", () => ({ getProjetWithRelationsById: vi.fn() }));
vi.mock("@/src/lib/prisma/prisma-user-projet-queries", () => ({
  getUserProjet: vi.fn(),
  getOtherAdmins: vi.fn(),
  updateUserProjetAidesFsUnselected: vi.fn(),
}));

const callRoute = (userId: string) =>
  GET(
    new NextRequest(`http://localhost/api/search-aides-for-projet?projetId=1&userId=${userId}&updateUnselectedFs=true`),
  );

describe("GET /api/search-aides-for-projet", () => {
  beforeEach(() => {
    vi.mocked(getServerSession).mockResolvedValue({ user: { id: "user" } });
    vi.mocked(getProjetWithRelationsById).mockResolvedValue({
      id: 1,
      fiches: [{ type: FicheType.SOLUTION, fiche_id: "fiche" }],
    } as never);
    vi.mocked(getUserProjet).mockResolvedValue({
      role: RoleProjet.LECTEUR,
      invitation_status: InvitationStatus.ACCEPTED,
    } as never);
  });

  it("refuse un utilisateur non connecté", async () => {
    vi.mocked(getServerSession).mockResolvedValue(null);
    expect((await callRoute("user")).status).toBe(401);
  });

  it("refuse un utilisateur extérieur au projet", async () => {
    vi.mocked(getUserProjet).mockResolvedValue(null);
    expect((await callRoute("user")).status).toBe(403);
    expect(updateUserProjetAidesFsUnselected).not.toHaveBeenCalled();
  });

  it("enregistre les préférences de l'utilisateur connecté", async () => {
    expect((await callRoute("user")).status).toBe(200);
    expect(updateUserProjetAidesFsUnselected).toHaveBeenCalledWith("user", 1, ["fiche"]);
  });

  it("ne modifie pas les préférences d'un autre membre", async () => {
    await callRoute("other-user");
    expect(updateUserProjetAidesFsUnselected).not.toHaveBeenCalled();
  });
});
