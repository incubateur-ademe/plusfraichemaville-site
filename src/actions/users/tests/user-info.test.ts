import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { discardInformationAction } from "../discard-information-action";
import { editUserInfoAction } from "../edit-user-info-action";
import { updateUserStatutAction } from "../update-user-statut-action";
import { EventType, StatutUser } from "@/src/generated/prisma/client";
import { createAnalytic } from "@/src/lib/prisma/prisma-analytics-queries";
import {
  getUserById,
  updateUser,
  updateUserDiscardedInformation,
  updateUserStatut,
} from "@/src/lib/prisma/prismaUserQueries";
import { createConnectContact } from "@/src/services/connect";
import { sendMSTeamsWebhook } from "@/src/services/teams/ms-teams-webhook";
import { CURRENT_USER_ID, mockSession } from "@/src/tests/auth-helpers";

vi.mock("@/src/lib/prisma/prisma-analytics-queries");
vi.mock("@/src/lib/prisma/prisma-user-projet-queries");
vi.mock("@/src/lib/prisma/prismaUserQueries");
vi.mock("@/src/services/connect");
vi.mock("@/src/services/teams/ms-teams-webhook");

const DATA = {
  userId: CURRENT_USER_ID,
  email: "user@test.fr",
  nom: "Nom",
  prenom: "Prénom",
  poste: "Poste",
  fonctionPrincipale: "Autre",
  nomEtablissement: "Mairie",
  canalAcquisition: "Recherche internet",
  customCanalAcquisition: "",
  acceptCommunicationProduit: true,
  acceptCommunicationSuiviProjet: false,
};
const UPDATED_USER = {
  id: CURRENT_USER_ID,
  email: DATA.email,
  nom_etablissement: "Mairie",
  siren_info: {},
  agentconnect_info: { siret: "123", phone_number: "0102030405" },
};

beforeEach(() => mockSession());
afterEach(() => vi.unstubAllEnvs());

describe("editUserInfoAction", () => {
  beforeEach(() => {
    vi.stubEnv("CONNECT_SYNC_ACTIVE", "true");
    vi.mocked(updateUser).mockResolvedValue(UPDATED_USER as never);
  });

  it("enregistre les informations sans appeler les services externes", async () => {
    expect(await editUserInfoAction(DATA)).toMatchObject({ type: "success", updatedUser: UPDATED_USER });
    expect(updateUser).toHaveBeenCalledWith(
      expect.objectContaining({
        userId: CURRENT_USER_ID,
        userNom: "Nom",
        canalAcquisition: "Recherche internet",
        acceptCommunicationProduit: true,
        acceptCommunicationSuiviProjet: false,
      }),
    );
    expect(createConnectContact).not.toHaveBeenCalled();
    expect(sendMSTeamsWebhook).not.toHaveBeenCalled();
  });

  it.each([
    { customCanalAcquisition: "Un salon", expected: "Un salon" },
    { customCanalAcquisition: "", expected: "Autre" },
  ])("enregistre le canal « Autre » précisé par « $customCanalAcquisition »", async (testCase) => {
    await editUserInfoAction({
      ...DATA,
      canalAcquisition: "Autre",
      customCanalAcquisition: testCase.customCanalAcquisition,
    });
    expect(updateUser).toHaveBeenCalledWith(expect.objectContaining({ canalAcquisition: testCase.expected }));
  });

  it.each([{ nom: "" }, { email: "invalide" }, { fonctionPrincipale: "Inconnue" }])(
    "refuse les données invalides %o",
    async (invalidData) => {
      expect(await editUserInfoAction({ ...DATA, ...invalidData })).toMatchObject({ message: "PARSING_ERROR" });
      expect(updateUser).not.toHaveBeenCalled();
    },
  );

  it("inscrit à la newsletter dans Connect", async () => {
    await editUserInfoAction({ ...DATA, subscribeToNewsletter: true });
    expect(createConnectContact).toHaveBeenCalledWith(
      expect.objectContaining({ email: DATA.email, abonnementNewsletter: true }),
    );
  });

  it("n'appelle pas Connect si la synchronisation est désactivée", async () => {
    vi.stubEnv("CONNECT_SYNC_ACTIVE", "false");
    await editUserInfoAction({ ...DATA, subscribeToNewsletter: true });
    expect(createConnectContact).not.toHaveBeenCalled();
  });

  it("réussit même si Connect est en erreur", async () => {
    vi.mocked(createConnectContact).mockRejectedValue(new Error("Erreur simulée"));
    expect((await editUserInfoAction({ ...DATA, subscribeToNewsletter: true })).type).toBe("success");
  });

  it("prévient l'équipe quand l'établissement n'a pas de SIREN", async () => {
    vi.mocked(updateUser).mockResolvedValue({ ...UPDATED_USER, siren_info: null } as never);
    await editUserInfoAction(DATA);
    expect(sendMSTeamsWebhook).toHaveBeenCalledOnce();
  });
});

describe("discardInformationAction", () => {
  it("ajoute l'information à celles déjà masquées", async () => {
    vi.mocked(getUserById).mockResolvedValue({ discardedInformation: ["a"] } as never);
    expect((await discardInformationAction(CURRENT_USER_ID, "b")).type).toBe("success");
    expect(updateUserDiscardedInformation).toHaveBeenCalledWith(CURRENT_USER_ID, ["a", "b"]);
  });

  it("ne fait rien si l'information est déjà masquée", async () => {
    vi.mocked(getUserById).mockResolvedValue({ discardedInformation: ["a"] } as never);
    expect((await discardInformationAction(CURRENT_USER_ID, "a")).type).toBe("success");
    expect(updateUserDiscardedInformation).not.toHaveBeenCalled();
  });
});

describe("updateUserStatutAction", () => {
  it("enregistre le statut et l'événement d'analyse", async () => {
    const statut = Object.values(StatutUser)[0];
    vi.mocked(updateUserStatut).mockResolvedValue({ id: CURRENT_USER_ID } as never);
    expect((await updateUserStatutAction(statut, CURRENT_USER_ID)).type).toBe("success");
    expect(updateUserStatut).toHaveBeenCalledWith(CURRENT_USER_ID, statut);
    expect(createAnalytic).toHaveBeenCalledWith(
      expect.objectContaining({ event_type: EventType.UPDATE_STATUT_USER, context: { statut } }),
    );
  });
});
