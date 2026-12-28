"use server";

import { auth } from "@/src/lib/next-auth/auth";
import { ResponseAction } from "../actions-types";
import { customCaptureException } from "@/src/lib/sentry/sentryCustomMessage";
import { getUserProjet, updateLastAccessToProjetByUser } from "@/src/lib/prisma/prisma-user-projet-queries";
import { PermissionManager } from "@/src/helpers/permission-manager";
import { getProjetWithRelationsById } from "@/src/lib/prisma/prismaProjetQueries";
import { ProjetWithRelations } from "@/src/lib/prisma/prismaCustomTypes";
import { InvitationStatus } from "@/src/generated/prisma/client";

export const updateUserProjetLastViewedAction = async (
  userId: string,
  projectId: number,
): Promise<
  ResponseAction<{
    projet?: ProjetWithRelations | null;
  }>
> => {
  try {
    const session = await auth();

    if (!session) {
      return { type: "error", message: "UNAUTHENTICATED" };
    }
    const canUpdateUser = new PermissionManager(session).canUpdateUser(userId);

    if (!canUpdateUser) {
      return { type: "error", message: "UNAUTHORIZED" };
    }

    const projectLink = await getUserProjet(userId, projectId);
    if (projectLink?.invitation_status !== InvitationStatus.ACCEPTED) {
      return { type: "error", message: "UNAUTHORIZED" };
    }
    await updateLastAccessToProjetByUser(projectLink);
    const updatedProjet = await getProjetWithRelationsById(projectId);

    return { type: "success", projet: updatedProjet };
  } catch (e) {
    customCaptureException("Error updating project last accessed fields in DB", e);
    return { type: "error", message: "TECHNICAL_ERROR" };
  }
};
