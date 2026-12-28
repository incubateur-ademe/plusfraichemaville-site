import { vi } from "vitest";
import { getServerSession } from "next-auth";
import { InvitationStatus, Prisma, type RoleProjet } from "@/src/generated/prisma/client";
import { auth } from "@/src/lib/next-auth/auth";
import { getUserProjet } from "@/src/lib/prisma/prisma-user-projet-queries";

export const CURRENT_USER_ID = "current-user";
export const OTHER_USER_ID = "other-user";
export const PROJET_ID = 1;

export const mockSession = (userId: string | null = CURRENT_USER_ID) => {
  const session = userId ? { user: { id: userId } } : null;
  vi.mocked(auth).mockResolvedValue(session as never);
  vi.mocked(getServerSession).mockResolvedValue(session);
};

type Membership = { role: RoleProjet; invitation_status?: InvitationStatus; [field: string]: unknown };

/**
 * Définit les liens entre les utilisateurs et le projet `PROJET_ID`. Les utilisateurs absents n'ont aucun lien.
 * Le fichier de test doit mocker `@/src/lib/prisma/prisma-user-projet-queries`.
 */
export const mockMemberships = (memberships: Record<string, Membership>) =>
  vi.mocked(getUserProjet).mockImplementation(async (userId, projetId) => {
    const membership = projetId === PROJET_ID ? memberships[userId] : undefined;
    return membership
      ? ({ user_id: userId, projet_id: projetId, invitation_status: InvitationStatus.ACCEPTED, ...membership } as never)
      : null;
  });

export const mockCurrentUserRole = (role: RoleProjet, invitationStatus?: InvitationStatus) =>
  mockMemberships({
    [CURRENT_USER_ID]: { role, invitation_status: invitationStatus ?? InvitationStatus.ACCEPTED },
  });

export const makePrismaError = (code: string) =>
  new Prisma.PrismaClientKnownRequestError("Erreur simulée", { code, clientVersion: "test" });
