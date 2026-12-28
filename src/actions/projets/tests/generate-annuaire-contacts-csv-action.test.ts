import { beforeEach, describe, expect, it, vi } from "vitest";
import { generateAnnuaireContactsCsvAction } from "../generate-annuaire-contacts-csv-action";
import { InvitationStatus, RoleProjet } from "@/src/generated/prisma/client";
import { auth } from "@/src/lib/next-auth/auth";
import { getUserProjet } from "@/src/lib/prisma/prisma-user-projet-queries";
import { getProjetWithRelationsById } from "@/src/lib/prisma/prismaProjetQueries";

vi.mock("@/src/lib/next-auth/auth", () => ({ auth: vi.fn() }));
vi.mock("@/src/lib/sentry/sentryCustomMessage", () => ({ captureError: vi.fn(), customCaptureException: vi.fn() }));
vi.mock("@/src/lib/prisma/prisma-user-projet-queries", () => ({ getUserProjet: vi.fn(), getOtherAdmins: vi.fn() }));
vi.mock("@/src/lib/prisma/prismaProjetQueries", () => ({ getProjetWithRelationsById: vi.fn() }));
vi.mock("@/src/lib/strapi/queries/retoursExperienceQueries", () => ({
  getRetoursExperiencesWithContactsById: vi.fn(),
}));

describe("generateAnnuaireContactsCsvAction", () => {
  beforeEach(() => {
    vi.mocked(auth).mockResolvedValue({ user: { id: "user" } } as never);
    vi.mocked(getProjetWithRelationsById).mockResolvedValue({ sourcing_user_projets: [], sourcing_rex: [] } as never);
  });

  it("refuse un utilisateur non connecté", async () => {
    vi.mocked(auth).mockResolvedValue(null);
    expect(await generateAnnuaireContactsCsvAction(1)).toMatchObject({ message: "UNAUTHENTICATED", csv: null });
  });

  it("refuse un utilisateur extérieur au projet", async () => {
    vi.mocked(getUserProjet).mockResolvedValue(null);
    expect(await generateAnnuaireContactsCsvAction(1)).toEqual({ type: "error", message: "UNAUTHORIZED", csv: null });
    expect(getProjetWithRelationsById).not.toHaveBeenCalled();
  });

  it("génère le CSV pour un lecteur du projet", async () => {
    vi.mocked(getUserProjet).mockResolvedValue({
      role: RoleProjet.LECTEUR,
      invitation_status: InvitationStatus.ACCEPTED,
    } as never);
    const result = await generateAnnuaireContactsCsvAction(1);
    expect(result.type).toBe("success");
    expect(result.csv).toContain("Type de contact");
  });
});
