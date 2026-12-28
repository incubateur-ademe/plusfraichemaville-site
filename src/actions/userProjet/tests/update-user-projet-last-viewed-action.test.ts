import { beforeEach, describe, expect, it, vi } from "vitest";
import { updateUserProjetLastViewedAction } from "../update-user-projet-last-viewed-action";
import { InvitationStatus, RoleProjet } from "@/src/generated/prisma/client";
import { auth } from "@/src/lib/next-auth/auth";
import { getUserProjet } from "@/src/lib/prisma/prisma-user-projet-queries";
import { getProjetWithRelationsById } from "@/src/lib/prisma/prismaProjetQueries";

vi.mock("@/src/lib/next-auth/auth", () => ({ auth: vi.fn() }));
vi.mock("@/src/lib/sentry/sentryCustomMessage", () => ({ captureError: vi.fn(), customCaptureException: vi.fn() }));
vi.mock("@/src/lib/prisma/prisma-user-projet-queries", () => ({
  getUserProjet: vi.fn(),
  getOtherAdmins: vi.fn(),
  updateLastAccessToProjetByUser: vi.fn(),
}));
vi.mock("@/src/lib/prisma/prismaProjetQueries", () => ({ getProjetWithRelationsById: vi.fn() }));

const mockStatus = (status: InvitationStatus) =>
  vi.mocked(getUserProjet).mockResolvedValue({ role: RoleProjet.LECTEUR, invitation_status: status } as never);

describe("updateUserProjetLastViewedAction", () => {
  beforeEach(() => {
    vi.mocked(auth).mockResolvedValue({ user: { id: "user" } } as never);
    vi.mocked(getProjetWithRelationsById).mockResolvedValue({ id: 1 } as never);
  });

  it.each([InvitationStatus.REQUESTED, InvitationStatus.INVITED])(
    "ne renvoie pas le projet à un utilisateur au statut %s",
    async (status) => {
      mockStatus(status);
      expect(await updateUserProjetLastViewedAction("user", 1)).toEqual({ type: "error", message: "UNAUTHORIZED" });
    },
  );

  it("renvoie le projet à un membre accepté", async () => {
    mockStatus(InvitationStatus.ACCEPTED);
    expect(await updateUserProjetLastViewedAction("user", 1)).toEqual({ type: "success", projet: { id: 1 } });
  });
});
