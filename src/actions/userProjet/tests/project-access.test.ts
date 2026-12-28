import { beforeEach, describe, expect, it, vi } from "vitest";
import { InvitationStatus, RoleProjet } from "@/src/generated/prisma/client";
import { acceptProjectRequestAction } from "../accept-project-request-action";
import { attachInvitationToUserAction } from "../attach-invitation-to-user-action";
import { declineProjectRequestAction } from "../decline-project-request-action";
import { deleteUserFromProjetAction } from "../delete-user-from-projet-action";
import { requestToJoinProjectAction } from "../request-to-join-project-action";
import { customCaptureException } from "@/src/lib/sentry/sentryCustomMessage";
import {
  acceptProjectRequest,
  attachInvitationsByToken,
  declineProjectRequest,
  deleteUserFromProject,
  getUserProjetById,
  renewOrCreateProjectJoinRequest,
} from "@/src/lib/prisma/prisma-user-projet-queries";
import { getUserById } from "@/src/lib/prisma/prismaUserQueries";
import { EmailService } from "@/src/services/brevo";
import {
  CURRENT_USER_ID,
  makePrismaError,
  mockCurrentUserRole,
  mockMemberships,
  mockSession,
  OTHER_USER_ID,
  PROJET_ID,
} from "@/src/tests/auth-helpers";

vi.mock("@/src/lib/prisma/prisma-analytics-queries");
vi.mock("@/src/lib/prisma/prisma-user-projet-queries");
vi.mock("@/src/lib/prisma/prismaProjetQueries");
vi.mock("@/src/lib/prisma/prismaUserQueries");
vi.mock("@/src/services/brevo");

const CURRENT_USER = { id: CURRENT_USER_ID };
const { ADMIN, LECTEUR } = RoleProjet;

beforeEach(() => {
  mockSession();
  mockMemberships({});
  vi.mocked(getUserById).mockResolvedValue(CURRENT_USER as never);
});

describe("requestToJoinProjectAction", () => {
  it("crée la demande et prévient l'administrateur", async () => {
    const link = { projet_id: PROJET_ID };
    vi.mocked(renewOrCreateProjectJoinRequest).mockResolvedValue(link as never);
    expect(await requestToJoinProjectAction(CURRENT_USER_ID, PROJET_ID)).toMatchObject({
      type: "success",
      message: "REQUEST_SENT",
    });
    expect(EmailService.prototype.sendRequestAccessEmail).toHaveBeenCalledWith(link);
  });

  it.each([
    { status: InvitationStatus.ACCEPTED, message: "REQUEST_ALREADY_IN_PROJET" },
    { status: InvitationStatus.INVITED, message: "REQUEST_ALREADY_INVITED" },
    { status: InvitationStatus.REQUESTED, message: "REQUEST_ALREADY_SENT" },
  ])("refuse une demande si le lien est déjà au statut $status", async ({ status, message }) => {
    mockCurrentUserRole(LECTEUR, status);
    expect(await requestToJoinProjectAction(CURRENT_USER_ID, PROJET_ID)).toEqual({ type: "error", message });
    expect(renewOrCreateProjectJoinRequest).not.toHaveBeenCalled();
  });
});

describe.each([
  { label: "accepter", action: acceptProjectRequestAction, query: acceptProjectRequest, accepted: true },
  { label: "refuser", action: declineProjectRequestAction, query: declineProjectRequest, accepted: false },
])("$label une demande d'accès", ({ action, query, accepted }) => {
  it("prévient le demandeur par email", async () => {
    mockCurrentUserRole(ADMIN);
    const link = { user: { email: "demandeur@test.fr" } };
    vi.mocked(query).mockResolvedValue(link as never);

    expect((await action(PROJET_ID, OTHER_USER_ID)).type).toBe("success");
    expect(vi.mocked(query).mock.calls[0].slice(0, 2)).toEqual([OTHER_USER_ID, PROJET_ID]);
    expect(EmailService.prototype.sendResponseRequestAccessEmail).toHaveBeenCalledWith(
      "demandeur@test.fr",
      link,
      CURRENT_USER,
      accepted,
    );
  });
});

describe("attachInvitationToUserAction", () => {
  it("rattache l'invitation avec son token", async () => {
    vi.mocked(attachInvitationsByToken).mockResolvedValue({ projet: { id: PROJET_ID } } as never);
    expect(await attachInvitationToUserAction(CURRENT_USER_ID, 20, "token")).toEqual({
      type: "success",
      updatedProjet: { id: PROJET_ID },
    });
    expect(attachInvitationsByToken).toHaveBeenCalledWith(20, "token", CURRENT_USER);
  });

  it("ne fait rien si l'invitation est déjà rattachée à l'utilisateur", async () => {
    vi.mocked(getUserProjetById).mockResolvedValue({ user_id: CURRENT_USER_ID } as never);
    expect(await attachInvitationToUserAction(CURRENT_USER_ID, 20, "token")).toEqual({ type: "success" });
    expect(attachInvitationsByToken).not.toHaveBeenCalled();
  });

  it.each([
    { code: "P2025", message: "INVITATION_NOT_FOUND" },
    { code: "P2002", message: "INVITATION_NOT_FOR_EMAIL" },
  ])("traduit l'erreur Prisma $code en $message", async ({ code, message }) => {
    vi.mocked(attachInvitationsByToken).mockRejectedValue(makePrismaError(code));
    expect(await attachInvitationToUserAction(CURRENT_USER_ID, 20, "token")).toEqual({ type: "error", message });
    expect(customCaptureException).not.toHaveBeenCalled();
  });
});

describe("deleteUserFromProjetAction", () => {
  it("retire un membre en gardant l'auteur de la suppression", async () => {
    mockMemberships({ [CURRENT_USER_ID]: { role: ADMIN }, [OTHER_USER_ID]: { role: LECTEUR } });
    expect((await deleteUserFromProjetAction(OTHER_USER_ID, PROJET_ID)).type).toBe("success");
    expect(deleteUserFromProject).toHaveBeenCalledWith(OTHER_USER_ID, PROJET_ID, CURRENT_USER_ID);
  });

  it("ne permet pas de retirer un administrateur", async () => {
    mockMemberships({ [CURRENT_USER_ID]: { role: ADMIN }, [OTHER_USER_ID]: { role: ADMIN } });
    expect(await deleteUserFromProjetAction(OTHER_USER_ID, PROJET_ID)).toMatchObject({ message: "UNAUTHORIZED" });
    expect(deleteUserFromProject).not.toHaveBeenCalled();
  });
});
