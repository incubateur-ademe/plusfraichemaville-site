import { InvitationStatus, RoleProjet } from "@/src/generated/prisma/browser";
import { getOtherAdmins, getUserProjet } from "@/src/lib/prisma/prisma-user-projet-queries";
import { Session } from "next-auth";

export class PermissionManager {
  authenticatedUserId?: string;

  constructor(session: Session | null) {
    this.authenticatedUserId = session?.user.id;
  }

  private async getUserProjectRole(projectId: number): Promise<RoleProjet | null> {
    if (!this.authenticatedUserId) {
      return null;
    }
    const userProjet = await getUserProjet(this.authenticatedUserId, projectId);
    // Une invitation ou une demande d'accès en attente ne donne aucun droit sur le projet.
    return userProjet?.invitation_status === InvitationStatus.ACCEPTED ? userProjet.role : null;
  }

  async checkOtherAdminsExist(projectId: number, targetUserId: string) {
    return (await getOtherAdmins(targetUserId, projectId)).length > 0;
  }

  async isAdmin(projectId: number): Promise<boolean> {
    const role = await this.getUserProjectRole(projectId);
    return role === RoleProjet.ADMIN;
  }

  async canEditProject(projectId: number) {
    const role = await this.getUserProjectRole(projectId);
    return role === RoleProjet.ADMIN || role === RoleProjet.EDITEUR;
  }

  async canViewProject(projectId: number) {
    const role = await this.getUserProjectRole(projectId);
    return role !== null;
  }

  async canDeleteProject(projectId: number) {
    return this.isAdmin(projectId);
  }

  async canShareProject(projectId: number) {
    const role = await this.getUserProjectRole(projectId);
    return role === RoleProjet.ADMIN || role === RoleProjet.EDITEUR;
  }

  canUpdateUser(userIdToUpdate: string) {
    return this.authenticatedUserId === userIdToUpdate;
  }

  canViewUserProject(userId: string) {
    return this.authenticatedUserId === userId;
  }

  async canModifiyUserRole(targetUserId: string, projectId: number) {
    if (!this.authenticatedUserId) {
      return false;
    }

    if (!(await this.canEditProject(projectId))) {
      return false;
    }

    const targetUserRole = await getUserProjet(targetUserId, projectId);
    if (targetUserRole?.role === RoleProjet.ADMIN) {
      return false;
    }

    if (this.authenticatedUserId !== targetUserId) {
      return true;
    } else {
      return await this.checkOtherAdminsExist(projectId, targetUserId);
    }
  }
}
