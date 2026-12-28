import { beforeEach, describe, expect, it, vi } from "vitest";
import { InvitationStatus, RoleProjet } from "@/src/generated/prisma/client";
import { inviteMemberAction } from "../invite-user-action";
import { resendInvitationAction } from "../resend-invitation-action";
import { updateUserRoleProjectAction } from "../update-user-role-project-action";
import { getLastEmailForUserProjet } from "@/src/lib/prisma/prisma-email-queries";
import {
  getUserProjetByEmailAndProjet,
  getUserProjetById,
  inviteMember,
  updateUserRoleProject,
} from "@/src/lib/prisma/prisma-user-projet-queries";
import { getProjetById } from "@/src/lib/prisma/prismaProjetQueries";
import { getUserByEmail, getUserById } from "@/src/lib/prisma/prismaUserQueries";
import { EmailService } from "@/src/services/brevo";
import {
  CURRENT_USER_ID,
  mockCurrentUserRole,
  mockMemberships,
  mockSession,
  OTHER_USER_ID,
  PROJET_ID,
} from "@/src/tests/auth-helpers";

vi.mock("@/src/lib/prisma/prisma-analytics-queries");
vi.mock("@/src/lib/prisma/prisma-email-queries");
vi.mock("@/src/lib/prisma/prisma-user-projet-queries");
vi.mock("@/src/lib/prisma/prismaProjetQueries");
vi.mock("@/src/lib/prisma/prismaUserQueries");
vi.mock("@/src/services/brevo");

const EMAIL = "invite@test.fr";
const CURRENT_USER = { id: CURRENT_USER_ID };
const INVITATION = { id: 20, projet_id: PROJET_ID, email_address: EMAIL };
const { ADMIN, EDITEUR, LECTEUR } = RoleProjet;

beforeEach(() => {
  mockSession();
  mockCurrentUserRole(EDITEUR);
  vi.mocked(getUserById).mockResolvedValue(CURRENT_USER as never);
  vi.mocked(EmailService.prototype.sendInvitationEmail).mockResolvedValue({ type: "success", message: "EMAIL_SENT" });
});

describe("inviteMemberAction", () => {
  beforeEach(() => {
    vi.mocked(getProjetById).mockResolvedValue({ id: PROJET_ID } as never);
    vi.mocked(inviteMember).mockResolvedValue(INVITATION as never);
  });

  it("invite une personne sans compte et lui envoie un email", async () => {
    expect(await inviteMemberAction(PROJET_ID, EMAIL, LECTEUR)).toMatchObject({
      type: "success",
      message: "EMAIL_SENT",
    });
    expect(inviteMember).toHaveBeenCalledWith(PROJET_ID, EMAIL, LECTEUR, undefined);
    expect(EmailService.prototype.sendInvitationEmail).toHaveBeenCalledWith(EMAIL, INVITATION, CURRENT_USER);
  });

  it("rattache l'invitation au compte existant", async () => {
    vi.mocked(getUserByEmail).mockResolvedValue({
      id: OTHER_USER_ID,
      projets: [{ projet_id: 999, invitation_status: InvitationStatus.ACCEPTED }],
    } as never);
    expect((await inviteMemberAction(PROJET_ID, EMAIL, LECTEUR)).type).toBe("success");
    expect(inviteMember).toHaveBeenCalledWith(PROJET_ID, EMAIL, LECTEUR, OTHER_USER_ID);
  });

  const EXISTING_LINKS = [
    { invitation_status: InvitationStatus.ACCEPTED, message: "USER_ALREADY_IN_PROJET" },
    { invitation_status: InvitationStatus.INVITED, message: "USER_ALREADY_INVITED_IN_PROJET" },
    { invitation_status: InvitationStatus.REQUESTED, message: "USER_ALREADY_REQUESTED_ACCESS_TO_PROJET" },
  ];

  it.each(EXISTING_LINKS)(
    "n'invite pas un utilisateur déjà lié au projet ($invitation_status)",
    async ({ invitation_status, message }) => {
      vi.mocked(getUserByEmail).mockResolvedValue({
        id: OTHER_USER_ID,
        projets: [{ projet_id: PROJET_ID, invitation_status }],
      } as never);
      expect(await inviteMemberAction(PROJET_ID, EMAIL, LECTEUR)).toMatchObject({ type: "error", message });
      expect(inviteMember).not.toHaveBeenCalled();
    },
  );

  it("n'invite pas deux fois une personne sans compte", async () => {
    vi.mocked(getUserProjetByEmailAndProjet).mockResolvedValue({
      invitation_status: InvitationStatus.INVITED,
    } as never);
    expect(await inviteMemberAction(PROJET_ID, EMAIL, LECTEUR)).toMatchObject({
      message: "USER_ALREADY_INVITED_IN_PROJET",
    });
    expect(inviteMember).not.toHaveBeenCalled();
  });

  it.each([
    { label: "un administrateur", email: EMAIL, role: ADMIN },
    { label: "un email invalide", email: "invalide", role: LECTEUR },
  ])("n'accepte pas d'inviter $label", async ({ email, role }) => {
    expect(await inviteMemberAction(PROJET_ID, email, role)).toMatchObject({ type: "error", message: "PARSING_ERROR" });
    expect(inviteMember).not.toHaveBeenCalled();
    expect(EmailService.prototype.sendInvitationEmail).not.toHaveBeenCalled();
  });
});

describe("resendInvitationAction", () => {
  const mockLastEmailSentMinutesAgo = (minutes: number) =>
    vi.mocked(getLastEmailForUserProjet).mockResolvedValue({
      sending_time: new Date(Date.now() - minutes * 60_000),
    } as never);

  beforeEach(() => {
    vi.mocked(getUserProjetById).mockResolvedValue(INVITATION as never);
  });

  it("refuse un nouvel envoi avant 10 minutes", async () => {
    mockLastEmailSentMinutesAgo(9);
    expect(await resendInvitationAction(INVITATION.id)).toEqual({
      type: "error",
      message: "INVITATION_RESEND_DELAY_TOO_SHORT",
    });
    expect(EmailService.prototype.sendInvitationEmail).not.toHaveBeenCalled();
  });

  it("renvoie l'email après 10 minutes", async () => {
    mockLastEmailSentMinutesAgo(11);
    expect(await resendInvitationAction(INVITATION.id)).toEqual({ type: "success", message: "EMAIL_SENT" });
    expect(EmailService.prototype.sendInvitationEmail).toHaveBeenCalledWith(EMAIL, INVITATION, CURRENT_USER);
  });

  it("utilise en priorité l'email du compte", async () => {
    const invitation = { ...INVITATION, user: { email: "compte@test.fr" } };
    vi.mocked(getUserProjetById).mockResolvedValue(invitation as never);
    await resendInvitationAction(INVITATION.id);
    expect(EmailService.prototype.sendInvitationEmail).toHaveBeenCalledWith("compte@test.fr", invitation, CURRENT_USER);
  });

  it("renvoie l'erreur d'envoi de l'email", async () => {
    vi.mocked(EmailService.prototype.sendInvitationEmail).mockResolvedValue({
      type: "error",
      message: "TECHNICAL_ERROR",
    });
    expect(await resendInvitationAction(INVITATION.id)).toEqual({ type: "error", message: "TECHNICAL_ERROR" });
  });

  it("refuse une invitation inexistante", async () => {
    vi.mocked(getUserProjetById).mockResolvedValue(null);
    expect(await resendInvitationAction(INVITATION.id)).toMatchObject({ message: "UNAUTHORIZED" });
  });
});

describe("updateUserRoleProjectAction", () => {
  it("ne permet pas de donner le rôle administrateur", async () => {
    mockCurrentUserRole(ADMIN);
    expect(await updateUserRoleProjectAction(OTHER_USER_ID, PROJET_ID, ADMIN)).toMatchObject({
      message: "ADMIN_ROLE_NOT_ALLOWED",
    });
    expect(updateUserRoleProject).not.toHaveBeenCalled();
  });

  it("ne permet pas de modifier le rôle d'un administrateur", async () => {
    mockMemberships({ [CURRENT_USER_ID]: { role: ADMIN }, [OTHER_USER_ID]: { role: ADMIN } });
    expect(await updateUserRoleProjectAction(OTHER_USER_ID, PROJET_ID, LECTEUR)).toMatchObject({
      message: "UNAUTHORIZED",
    });
    expect(updateUserRoleProject).not.toHaveBeenCalled();
  });
});
