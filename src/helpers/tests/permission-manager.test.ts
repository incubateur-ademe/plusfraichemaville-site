import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Session } from "next-auth";
import { InvitationStatus, RoleProjet, type user_projet } from "@/src/generated/prisma/client";
import { PermissionManager } from "@/src/helpers/permission-manager";
import { getOtherAdmins, getUserProjet } from "@/src/lib/prisma/prisma-user-projet-queries";

vi.mock("@/src/lib/prisma/prisma-user-projet-queries", () => ({ getUserProjet: vi.fn(), getOtherAdmins: vi.fn() }));

const PROJET_ID = 1;
const CURRENT_USER_ID = "current-user";
const TARGET_USER_ID = "target-user";

const { ADMIN, EDITEUR, LECTEUR } = RoleProjet;
const { ACCEPTED, INVITED, REQUESTED, DECLINED } = InvitationStatus;

const makeLink = (role: RoleProjet, status: InvitationStatus = ACCEPTED) =>
  ({ role, invitation_status: status }) as user_projet;

const mockLinks = (links: Record<string, user_projet>) =>
  vi.mocked(getUserProjet).mockImplementation(async (userId) => links[userId] ?? null);

const permission = new PermissionManager({ user: { id: CURRENT_USER_ID } } as Session);

const getProjectPermissions = async (manager: PermissionManager) => ({
  view: await manager.canViewProject(PROJET_ID),
  edit: await manager.canEditProject(PROJET_ID),
  share: await manager.canShareProject(PROJET_ID),
  delete: await manager.canDeleteProject(PROJET_ID),
});

const NO_PERMISSION = { view: false, edit: false, share: false, delete: false };

describe("PermissionManager", () => {
  beforeEach(() => {
    mockLinks({});
    vi.mocked(getOtherAdmins).mockResolvedValue([]);
  });

  it.each([
    { role: ADMIN, expected: { view: true, edit: true, share: true, delete: true } },
    { role: EDITEUR, expected: { view: true, edit: true, share: true, delete: false } },
    { role: LECTEUR, expected: { view: true, edit: false, share: false, delete: false } },
  ])("donne les droits du rôle $role à un membre accepté", async ({ role, expected }) => {
    mockLinks({ [CURRENT_USER_ID]: makeLink(role) });
    expect(await getProjectPermissions(permission)).toEqual(expected);
  });

  it.each(
    [INVITED, REQUESTED, DECLINED].flatMap((status) => [ADMIN, EDITEUR, LECTEUR].map((role) => ({ status, role }))),
  )("ne donne aucun droit à un $role dont le statut est $status", async ({ status, role }) => {
    mockLinks({ [CURRENT_USER_ID]: makeLink(role, status) });
    expect(await getProjectPermissions(permission)).toEqual(NO_PERMISSION);
  });

  it("ne donne aucun droit à un utilisateur sans lien avec le projet", async () => {
    expect(await getProjectPermissions(permission)).toEqual(NO_PERMISSION);
  });

  it("ne donne aucun droit sans session", async () => {
    mockLinks({ [CURRENT_USER_ID]: makeLink(ADMIN) });
    expect(await getProjectPermissions(new PermissionManager(null))).toEqual(NO_PERMISSION);
  });

  it("ne permet de modifier que son propre compte", () => {
    expect(permission.canUpdateUser(CURRENT_USER_ID)).toBe(true);
    expect(permission.canUpdateUser(TARGET_USER_ID)).toBe(false);
  });

  describe("canModifiyUserRole", () => {
    it.each([
      { current: ADMIN, target: LECTEUR, expected: true },
      { current: EDITEUR, target: LECTEUR, expected: true },
      { current: LECTEUR, target: LECTEUR, expected: false },
      { current: ADMIN, target: ADMIN, expected: false },
      { current: EDITEUR, target: ADMIN, expected: false },
    ])("$current sur $target : $expected", async ({ current, target, expected }) => {
      mockLinks({ [CURRENT_USER_ID]: makeLink(current), [TARGET_USER_ID]: makeLink(target) });
      expect(await permission.canModifiyUserRole(TARGET_USER_ID, PROJET_ID)).toBe(expected);
    });

    it("permet de gérer un membre dont l'invitation est en attente", async () => {
      mockLinks({ [CURRENT_USER_ID]: makeLink(ADMIN), [TARGET_USER_ID]: makeLink(LECTEUR, INVITED) });
      expect(await permission.canModifiyUserRole(TARGET_USER_ID, PROJET_ID)).toBe(true);
    });
  });
});
