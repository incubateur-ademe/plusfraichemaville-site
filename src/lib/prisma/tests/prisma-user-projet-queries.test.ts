import { beforeEach, describe, expect, it, vi } from "vitest";
import { InvitationStatus, RoleProjet, type User } from "@/src/generated/prisma/client";
import { prismaClient } from "@/src/lib/prisma/prismaClient";
import { getOtherAdmins, renewOrCreateProjectJoinRequest } from "@/src/lib/prisma/prisma-user-projet-queries";

vi.mock("@/src/lib/prisma/prismaClient", () => ({
  prismaClient: { user_projet: { upsert: vi.fn(), findMany: vi.fn() } },
}));
vi.mock("@/src/lib/prisma/prismaProjetQueries", () => ({ projetUpdated: vi.fn() }));

// Ces tests ne vérifient que les arguments passés à Prisma, en attendant des tests d'intégration sur une vraie base.
describe("prisma-user-projet-queries", () => {
  beforeEach(() => {
    vi.mocked(prismaClient.user_projet.upsert).mockResolvedValue({ projet_id: 1 } as never);
  });

  it("une nouvelle demande d'accès ne redonne pas l'ancien rôle", async () => {
    await renewOrCreateProjectJoinRequest(1, { id: "user", email: "user@test.fr" } as User);

    const { create, update } = vi.mocked(prismaClient.user_projet.upsert).mock.calls[0][0];
    const expected = { role: RoleProjet.LECTEUR, invitation_status: InvitationStatus.REQUESTED };
    expect(create).toMatchObject(expected);
    expect(update).toMatchObject(expected);
  });

  it("seuls les membres acceptés comptent comme autres administrateurs", async () => {
    await getOtherAdmins("user", 1);

    expect(vi.mocked(prismaClient.user_projet.findMany).mock.calls[0][0]?.where).toMatchObject({
      role: RoleProjet.ADMIN,
      invitation_status: InvitationStatus.ACCEPTED,
      deleted_at: null,
    });
  });
});
