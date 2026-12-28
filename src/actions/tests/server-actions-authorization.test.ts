import { readdirSync } from "node:fs";
import { beforeEach, describe, expect, it, vi, type Mock } from "vitest";
import { InvitationStatus, RoleProjet, StatutProjet, StatutUser } from "@/src/generated/prisma/client";
import { TypeFiche, TypeUpdate } from "@/src/helpers/common";
import {
  CURRENT_USER_ID,
  mockCurrentUserRole,
  mockMemberships,
  mockSession,
  OTHER_USER_ID,
  PROJET_ID,
} from "@/src/tests/auth-helpers";
import { customCaptureException } from "@/src/lib/sentry/sentryCustomMessage";
import type { ResponseAction } from "@/src/actions/actions-types";

import { comebackLaterDiagnosticSimulationAction } from "../diagnostic-simulation/comeback-later-diagnostic-simulation-action";
import { upsertDiagnosticSimulationAction } from "../diagnostic-simulation/upsert-diagnostic-simulation-action";
import { addFichesSolutionsToEstimationAction } from "../estimation/add-fiches-solutions-to-estimation-action";
import { createEstimationAction } from "../estimation/create-estimation-action";
import { deleteEstimationAction } from "../estimation/delete-estimation-action";
import { deleteFicheSolutionInEstimationAction } from "../estimation/delete-fiche-solution-in-estimation-action";
import { updateEstimationMateriauxAction } from "../estimation/update-estimation-materiaux-action";
import { addAideInProjetAction } from "../projet/add-aide-in-projet-action";
import { deleteAideInProjetAction } from "../projet/delete-aide-in-projet-action";
import { deleteProjetAction } from "../projets/delete-projet-action";
import { exportSyntheseProjetAction } from "../projets/export-synthese-projet-action";
import { generateAnnuaireContactsCsvAction } from "../projets/generate-annuaire-contacts-csv-action";
import { getPendingUserProjetsAction } from "../projets/get-pending-user-projets-action";
import { getUserProjetsAction } from "../projets/get-user-projets-action";
import { getUserUserProjetsAction } from "../projets/get-user-user-projets-action";
import { leaveProjetAction } from "../projets/leave-projet-action";
import { updateFichesProjetAction } from "../projets/update-fiches-projet-action";
import { updateProjetStatutAction } from "../projets/update-projet-statut-action";
import { updateProjetVisibilityAction } from "../projets/update-projet-visibility-action";
import { updateRecommandationsViewedByUser } from "../projets/update-recommandations-viewed-by-user-action";
import { updateRexContactInProjetAction } from "../projets/update-rex-contact-in-projet-action";
import { updateUserContactInProjetAction } from "../projets/update-user-contact-in-projet-action";
import { upsertProjetAction } from "../projets/upsert-projet-action";
import { acceptProjectInvitationAction } from "../userProjet/accept-project-invitation-action";
import { acceptProjectRequestAction } from "../userProjet/accept-project-request-action";
import { addAideAlreadySeenAction } from "../userProjet/add-aide-already-seen-action";
import { addAideMoreInfoClickedAction } from "../userProjet/add-aide-more-info-clicked-action";
import { addAnnuaireProjetClickedAction } from "../userProjet/add-annuaire-projet-clicked-action";
import { addFicheDiagnosticSeenAction } from "../userProjet/add-fiche-diagnostic-seen-action";
import { attachInvitationToUserAction } from "../userProjet/attach-invitation-to-user-action";
import { declineProjectInvitationAction } from "../userProjet/decline-project-invitation-action";
import { declineProjectRequestAction } from "../userProjet/decline-project-request-action";
import { deleteUserFromProjetAction } from "../userProjet/delete-user-from-projet-action";
import { requestToJoinProjectAction } from "../userProjet/request-to-join-project-action";
import { updateUserProjetLastViewedAction } from "../userProjet/update-user-projet-last-viewed-action";
import { discardInformationAction } from "../users/discard-information-action";
import { editUserInfoAction } from "../users/edit-user-info-action";
import { getUserInfoAction } from "../users/get-user-info-action";
import { inviteMemberAction } from "../users/invite-user-action";
import { resendInvitationAction } from "../users/resend-invitation-action";
import { updateUserBrowsingDateAction } from "../users/update-user-browsing-date-action";
import { updateUserRoleProjectAction } from "../users/update-user-role-project-action";
import { updateUserStatutAction } from "../users/update-user-statut-action";

import { fetchAideFromAidesTerritoiresById } from "@/src/lib/aidesTerritoires/fetch";
import { generateSyntheseProjetPptx } from "@/src/lib/pptx-automizer/generate-synthese-projet-pptx";
import * as diagnosticQueries from "@/src/lib/prisma/prisma-diagnostic-simulation-queries";
import * as projetAidesQueries from "@/src/lib/prisma/prisma-projet-aides-queries";
import * as projetFicheQueries from "@/src/lib/prisma/prisma-projet-fiche-queries";
import * as sourcingContactQueries from "@/src/lib/prisma/prisma-projet-sourcing-contact-queries";
import * as userProjetQueries from "@/src/lib/prisma/prisma-user-projet-queries";
import { getLastEmailForUserProjet } from "@/src/lib/prisma/prisma-email-queries";
import { upsertAide } from "@/src/lib/prisma/prismaAideQueries";
import * as estimationQueries from "@/src/lib/prisma/prismaEstimationQueries";
import * as projetQueries from "@/src/lib/prisma/prismaProjetQueries";
import * as userQueries from "@/src/lib/prisma/prismaUserQueries";

vi.mock("@/src/lib/aidesTerritoires/fetch");
vi.mock("@/src/lib/pptx-automizer/generate-synthese-projet-pptx", () => ({ generateSyntheseProjetPptx: vi.fn() }));
vi.mock("@/src/lib/prisma/prisma-analytics-queries");
vi.mock("@/src/lib/prisma/prisma-commune-queries");
vi.mock("@/src/lib/prisma/prisma-diagnostic-simulation-queries");
vi.mock("@/src/lib/prisma/prisma-email-queries");
vi.mock("@/src/lib/prisma/prisma-projet-aides-queries");
vi.mock("@/src/lib/prisma/prisma-projet-fiche-queries");
vi.mock("@/src/lib/prisma/prisma-projet-sourcing-contact-queries");
vi.mock("@/src/lib/prisma/prisma-user-projet-queries");
vi.mock("@/src/lib/prisma/prismaAideQueries");
vi.mock("@/src/lib/prisma/prismaCollectiviteQueries");
vi.mock("@/src/lib/prisma/prismaEstimationQueries");
vi.mock("@/src/lib/prisma/prismaProjetQueries");
vi.mock("@/src/lib/prisma/prismaUserQueries");
vi.mock("@/src/lib/strapi/queries/fichesSolutionsQueries");
vi.mock("@/src/lib/strapi/queries/retoursExperienceQueries");
vi.mock("@/src/services/brevo");
vi.mock("@/src/services/connect");
vi.mock("@/src/services/teams/ms-teams-webhook");

type ActionCase = {
  /** Appelle l'action ; `userId` est l'utilisateur visé, pour les actions qui en prennent un. */
  run: (userId: string) => Promise<ResponseAction<object>>;
  /** Requête protégée : ne doit être appelée que si l'utilisateur a les droits. */
  guarded: unknown;
  /** L'action laisse remonter les erreurs de la requête protégée. */
  throws?: boolean;
};

const { ADMIN, EDITEUR, LECTEUR } = RoleProjet;
const ESTIMATION_ID = 10;
const USER_INFO = {
  email: "user@test.fr",
  nom: "Nom",
  prenom: "Prénom",
  poste: "Poste",
  fonctionPrincipale: "Autre",
  nomEtablissement: "Mairie",
  canalAcquisition: "Recherche internet",
  customCanalAcquisition: "",
  acceptCommunicationProduit: false,
  acceptCommunicationSuiviProjet: false,
};

/** Actions réservées aux membres acceptés du projet ayant au moins le rôle indiqué. */
const PROJET_ACTIONS: Record<string, ActionCase & { minimumRole: RoleProjet }> = {
  "diagnostic-simulation/comeback-later-diagnostic-simulation-action.ts": {
    minimumRole: EDITEUR,
    run: () => comebackLaterDiagnosticSimulationAction(PROJET_ID),
    guarded: diagnosticQueries.comeBackLaterDiagnosticSimulation,
  },
  "diagnostic-simulation/upsert-diagnostic-simulation-action.ts": {
    minimumRole: EDITEUR,
    run: () => upsertDiagnosticSimulationAction(PROJET_ID, { questions: [] }, true),
    guarded: diagnosticQueries.upsertDiagnosticSimulation,
  },
  "estimation/add-fiches-solutions-to-estimation-action.ts": {
    minimumRole: EDITEUR,
    run: () => addFichesSolutionsToEstimationAction(ESTIMATION_ID, { ficheSolutionIds: ["fiche"] }),
    guarded: estimationQueries.addFichesSolutionsToEstimation,
  },
  "estimation/create-estimation-action.ts": {
    minimumRole: EDITEUR,
    run: () => createEstimationAction(PROJET_ID, { ficheSolutionIds: ["fiche"] }),
    guarded: estimationQueries.createEstimation,
  },
  "estimation/delete-estimation-action.ts": {
    minimumRole: EDITEUR,
    run: () => deleteEstimationAction(ESTIMATION_ID),
    guarded: estimationQueries.deleteEstimation,
  },
  "estimation/delete-fiche-solution-in-estimation-action.ts": {
    minimumRole: EDITEUR,
    run: () => deleteFicheSolutionInEstimationAction(ESTIMATION_ID, "fiche"),
    guarded: estimationQueries.deleteFicheSolutionInEstimation,
  },
  "estimation/update-estimation-materiaux-action.ts": {
    minimumRole: EDITEUR,
    run: () => updateEstimationMateriauxAction(ESTIMATION_ID, { ficheSolutionId: "fiche", quantite: 1 }),
    guarded: estimationQueries.updateEstimationMateriaux,
  },
  "projet/add-aide-in-projet-action.ts": {
    minimumRole: EDITEUR,
    run: () => addAideInProjetAction(PROJET_ID, 5),
    guarded: projetAidesQueries.addAideInProjet,
  },
  "projet/delete-aide-in-projet-action.ts": {
    minimumRole: EDITEUR,
    run: () => deleteAideInProjetAction(PROJET_ID, 5),
    guarded: projetAidesQueries.deleteAideInProjet,
  },
  "projets/delete-projet-action.ts": {
    minimumRole: ADMIN,
    run: () => deleteProjetAction(PROJET_ID),
    guarded: projetQueries.deleteProjet,
  },
  "projets/export-synthese-projet-action.ts": {
    minimumRole: LECTEUR,
    run: () =>
      exportSyntheseProjetAction(PROJET_ID, {
        includeCarteLcz: false,
        includeClimadiag: false,
        diagnosticIds: [],
        includeAnalyseSimplifiee: false,
        solutionIds: [],
        aideIds: [],
      }),
    guarded: generateSyntheseProjetPptx,
  },
  "projets/generate-annuaire-contacts-csv-action.ts": {
    minimumRole: LECTEUR,
    run: () => generateAnnuaireContactsCsvAction(PROJET_ID),
    guarded: projetQueries.getProjetWithRelationsById,
  },
  "projets/update-fiches-projet-action.ts": {
    minimumRole: EDITEUR,
    run: () =>
      updateFichesProjetAction({
        projetId: PROJET_ID,
        ficheId: "fiche",
        typeFiche: TypeFiche.solution,
        typeUpdate: TypeUpdate.add,
      }),
    guarded: projetFicheQueries.addProjetFiche,
  },
  "projets/update-projet-statut-action.ts": {
    minimumRole: EDITEUR,
    run: () => updateProjetStatutAction(PROJET_ID, Object.values(StatutProjet)[0]),
    guarded: projetQueries.updateProjetStatut,
  },
  "projets/update-projet-visibility-action.ts": {
    minimumRole: EDITEUR,
    run: () => updateProjetVisibilityAction(PROJET_ID, true),
    guarded: projetQueries.updateProjetVisibility,
  },
  "projets/update-recommandations-viewed-by-user-action.ts": {
    minimumRole: EDITEUR,
    run: (userId) => updateRecommandationsViewedByUser(`${PROJET_ID}`, userId, TypeUpdate.add),
    guarded: projetQueries.addRecommandationsViewedBy,
    throws: true,
  },
  "projets/update-rex-contact-in-projet-action.ts": {
    minimumRole: EDITEUR,
    run: () => updateRexContactInProjetAction(PROJET_ID, { rexId: "rex", contactId: "1" }, TypeUpdate.add),
    guarded: projetQueries.updateSourcingRexProjet,
  },
  "projets/update-user-contact-in-projet-action.ts": {
    minimumRole: EDITEUR,
    run: () => updateUserContactInProjetAction(PROJET_ID, 20, TypeUpdate.add),
    guarded: sourcingContactQueries.addContactToProjet,
  },
  "projets/upsert-projet-action.ts": {
    minimumRole: EDITEUR,
    run: () =>
      upsertProjetAction({
        projetId: PROJET_ID,
        nom: "Projet",
        typeEspace: "place",
        isPublic: false,
        collectivite: { id: 3, banId: "ban", nomCommune: "Commune", codeInsee: "12345" },
      }),
    guarded: projetQueries.createOrUpdateProjet,
  },
  "userProjet/accept-project-request-action.ts": {
    minimumRole: EDITEUR,
    run: () => acceptProjectRequestAction(PROJET_ID, OTHER_USER_ID),
    guarded: userProjetQueries.acceptProjectRequest,
  },
  "userProjet/decline-project-request-action.ts": {
    minimumRole: EDITEUR,
    run: () => declineProjectRequestAction(PROJET_ID, OTHER_USER_ID),
    guarded: userProjetQueries.declineProjectRequest,
  },
  "userProjet/delete-user-from-projet-action.ts": {
    minimumRole: EDITEUR,
    run: () => deleteUserFromProjetAction(OTHER_USER_ID, PROJET_ID),
    guarded: userProjetQueries.deleteUserFromProject,
  },
  "users/invite-user-action.ts": {
    minimumRole: EDITEUR,
    run: () => inviteMemberAction(PROJET_ID, "invite@test.fr", LECTEUR),
    guarded: userProjetQueries.inviteMember,
  },
  "users/resend-invitation-action.ts": {
    minimumRole: EDITEUR,
    run: () => resendInvitationAction(20),
    guarded: getLastEmailForUserProjet,
  },
  "users/update-user-role-project-action.ts": {
    minimumRole: EDITEUR,
    run: () => updateUserRoleProjectAction(OTHER_USER_ID, PROJET_ID, LECTEUR),
    guarded: userProjetQueries.updateUserRoleProject,
  },
};

/** Actions qu'un utilisateur ne peut faire que pour lui-même. */
const SELF_ACTIONS: Record<string, ActionCase & { withoutMembership?: boolean }> = {
  "projets/get-pending-user-projets-action.ts": {
    run: (userId) => getPendingUserProjetsAction(userId),
    guarded: projetQueries.getPendingUserProjets,
    throws: true,
  },
  "projets/get-user-projets-action.ts": {
    run: (userId) => getUserProjetsAction(userId),
    guarded: projetQueries.getUserProjets,
    throws: true,
  },
  "projets/get-user-user-projets-action.ts": {
    run: (userId) => getUserUserProjetsAction(userId),
    guarded: userProjetQueries.getUserUserProjetByUserId,
    throws: true,
  },
  "projets/leave-projet-action.ts": {
    run: (userId) => leaveProjetAction(userId, PROJET_ID),
    guarded: projetQueries.leaveProject,
  },
  "userProjet/accept-project-invitation-action.ts": {
    run: (userId) => acceptProjectInvitationAction(userId, PROJET_ID),
    guarded: userProjetQueries.acceptProjectInvitation,
  },
  "userProjet/add-aide-already-seen-action.ts": {
    run: (userId) => addAideAlreadySeenAction(userId, PROJET_ID, 5),
    guarded: userProjetQueries.addAideAlreadySeenToUserProjet,
  },
  "userProjet/add-aide-more-info-clicked-action.ts": {
    run: (userId) => addAideMoreInfoClickedAction(userId, PROJET_ID, 5),
    guarded: userProjetQueries.addAideMoreInfoClickedToUserProjet,
  },
  "userProjet/add-annuaire-projet-clicked-action.ts": {
    run: (userId) => addAnnuaireProjetClickedAction(userId, PROJET_ID, "rex", "rex"),
    guarded: userProjetQueries.addAnnuaireRexProjetClickedToUserProjet,
  },
  "userProjet/add-fiche-diagnostic-seen-action.ts": {
    run: (userId) => addFicheDiagnosticSeenAction(userId, PROJET_ID, "fiche"),
    guarded: userProjetQueries.addFicheDiagnosticSeenToUserProjet,
  },
  "userProjet/attach-invitation-to-user-action.ts": {
    run: (userId) => attachInvitationToUserAction(userId, 20, "token"),
    guarded: userProjetQueries.attachInvitationsByToken,
  },
  "userProjet/decline-project-invitation-action.ts": {
    run: (userId) => declineProjectInvitationAction(userId, PROJET_ID),
    guarded: userProjetQueries.declineProjectInvitation,
  },
  "userProjet/request-to-join-project-action.ts": {
    run: (userId) => requestToJoinProjectAction(userId, PROJET_ID),
    guarded: userProjetQueries.renewOrCreateProjectJoinRequest,
    withoutMembership: true,
  },
  "userProjet/update-user-projet-last-viewed-action.ts": {
    run: (userId) => updateUserProjetLastViewedAction(userId, PROJET_ID),
    guarded: userProjetQueries.updateLastAccessToProjetByUser,
  },
  "users/discard-information-action.ts": {
    run: (userId) => discardInformationAction(userId, "modal"),
    guarded: userQueries.updateUserDiscardedInformation,
  },
  "users/edit-user-info-action.ts": {
    run: (userId) => editUserInfoAction({ ...USER_INFO, userId }),
    guarded: userQueries.updateUser,
  },
  "users/get-user-info-action.ts": {
    run: (userId) => getUserInfoAction(userId),
    guarded: userQueries.getUserById,
    throws: true,
  },
  "users/update-user-browsing-date-action.ts": {
    run: (userId) => updateUserBrowsingDateAction(userId),
    guarded: userQueries.updateUserBrowsingDate,
  },
  "users/update-user-statut-action.ts": {
    run: (userId) => updateUserStatutAction(Object.values(StatutUser)[0], userId),
    guarded: userQueries.updateUserStatut,
  },
};

/** Actions dont la règle d'accès est particulière, testée dans le fichier de test de leur domaine. */
const ACTIONS_WITH_CUSTOM_ACCESS = ["projets/get-public-projets-action.ts"];

const projetCases = Object.entries(PROJET_ACTIONS).map(([file, action]) => ({ file, ...action }));
const selfCases = Object.entries(SELF_ACTIONS).map(([file, action]) => ({ file, ...action }));
const allCases = [...projetCases, ...selfCases];

const ROLES_BY_RIGHTS = [LECTEUR, EDITEUR, ADMIN];

describe("autorisations des server actions", () => {
  beforeEach(() => {
    mockSession();
    mockMemberships({
      [CURRENT_USER_ID]: {
        role: LECTEUR,
        aides_already_seen: [],
        aides_more_info_clicked: [],
        annuaire_rex_projet_clicked: [],
      },
    });
    vi.mocked(diagnosticQueries.getDiagnosticSimulationsByProjet).mockResolvedValue([]);
    vi.mocked(estimationQueries.getEstimationById).mockResolvedValue({
      id: ESTIMATION_ID,
      projet_id: PROJET_ID,
    } as never);
    vi.mocked(fetchAideFromAidesTerritoiresById).mockResolvedValue({ id: 5, aid_types_full: [] } as never);
    vi.mocked(upsertAide).mockResolvedValue({ id: 50 } as never);
    vi.mocked(projetQueries.getProjetById).mockResolvedValue({ id: PROJET_ID } as never);
    vi.mocked(projetQueries.getProjetWithRelationsById).mockResolvedValue({
      id: PROJET_ID,
      nom: "Projet",
      fiches: [],
      estimations: [],
      projetAides: [],
    } as never);
    vi.mocked(userProjetQueries.getUserProjetById).mockResolvedValue({ id: 20, projet_id: PROJET_ID } as never);
    vi.mocked(userProjetQueries.getOtherAdmins).mockResolvedValue([]);
    vi.mocked(userQueries.getUserById).mockResolvedValue({ id: CURRENT_USER_ID } as never);
  });

  it("chaque action est déclarée dans ce fichier", () => {
    const actionFiles = readdirSync("src/actions", { recursive: true, encoding: "utf8" })
      .map((file) => file.replaceAll("\\", "/"))
      .filter((file) => file.endsWith("-action.ts"));

    expect([...allCases.map(({ file }) => file), ...ACTIONS_WITH_CUSTOM_ACCESS].sort()).toEqual(actionFiles.sort());
  });

  it.each(allCases)("$file refuse un utilisateur non connecté", async ({ run, guarded }) => {
    mockSession(null);
    expect(await run(CURRENT_USER_ID)).toMatchObject({ type: "error", message: "UNAUTHENTICATED" });
    expect(guarded).not.toHaveBeenCalled();
  });

  it.each(allCases.filter(({ throws }) => !throws))(
    "$file renvoie une erreur technique et prévient Sentry si la requête échoue",
    async ({ run, guarded, ...action }) => {
      if ("minimumRole" in action) {
        mockCurrentUserRole(action.minimumRole);
      } else if (action.withoutMembership) {
        mockMemberships({});
      }
      (guarded as Mock).mockRejectedValue(new Error("Erreur simulée"));
      expect(await run(CURRENT_USER_ID)).toMatchObject({ type: "error", message: "TECHNICAL_ERROR" });
      expect(customCaptureException).toHaveBeenCalledOnce();
    },
  );

  describe.each(projetCases)("$file", ({ run, guarded, minimumRole }) => {
    const expectForbidden = async () => {
      const result = await run(CURRENT_USER_ID);
      expect(result.type).toBe("error");
      expect(result.message).toMatch(/UNAUTHORIZED$/);
      expect(guarded).not.toHaveBeenCalled();
    };

    it("refuse un utilisateur extérieur au projet", async () => {
      mockMemberships({ [OTHER_USER_ID]: { role: ADMIN } });
      await expectForbidden();
    });

    it.each([InvitationStatus.REQUESTED, InvitationStatus.INVITED])(
      "refuse un membre dont le statut est %s",
      async (status) => {
        mockCurrentUserRole(ADMIN, status);
        await expectForbidden();
      },
    );

    const minimumIndex = ROLES_BY_RIGHTS.indexOf(minimumRole);

    it.each(ROLES_BY_RIGHTS.slice(0, minimumIndex))("refuse le rôle %s", async (role) => {
      mockCurrentUserRole(role);
      await expectForbidden();
    });

    it.each(ROLES_BY_RIGHTS.slice(minimumIndex))("autorise le rôle %s", async (role) => {
      mockCurrentUserRole(role);
      await run(CURRENT_USER_ID);
      expect(guarded).toHaveBeenCalled();
    });
  });

  describe.each(selfCases)("$file", ({ run, guarded, withoutMembership }) => {
    it("refuse d'agir pour un autre utilisateur", async () => {
      expect(await run(OTHER_USER_ID)).toMatchObject({ type: "error", message: "UNAUTHORIZED" });
      expect(guarded).not.toHaveBeenCalled();
    });

    it("autorise l'utilisateur pour lui-même", async () => {
      if (withoutMembership) {
        mockMemberships({});
      }
      await run(CURRENT_USER_ID);
      expect(guarded).toHaveBeenCalled();
    });
  });

  it("refuse de modifier les recommandations vues par un autre utilisateur", async () => {
    mockCurrentUserRole(ADMIN);
    expect(await updateRecommandationsViewedByUser(`${PROJET_ID}`, OTHER_USER_ID, TypeUpdate.add)).toMatchObject({
      message: "UNAUTHORIZED",
    });
  });
});
