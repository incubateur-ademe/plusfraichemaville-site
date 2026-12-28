import { beforeEach, describe, expect, it, vi } from "vitest";
import { EventType, FicheType, RoleProjet } from "@/src/generated/prisma/client";
import { deleteProjetAction } from "../delete-projet-action";
import { exportSyntheseProjetAction } from "../export-synthese-projet-action";
import { getPublicProjetsAction } from "../get-public-projets-action";
import { leaveProjetAction } from "../leave-projet-action";
import { updateFichesProjetAction } from "../update-fiches-projet-action";
import { updateProjetVisibilityAction } from "../update-projet-visibility-action";
import { updateRexContactInProjetAction } from "../update-rex-contact-in-projet-action";
import { updateUserContactInProjetAction } from "../update-user-contact-in-projet-action";
import { upsertProjetAction } from "../upsert-projet-action";
import { getOrCreateCollectiviteFromForm } from "@/src/actions/collectivites/get-or-create-collectivite-from-form";
import { TypeFiche, TypeUpdate } from "@/src/helpers/common";
import { generateSyntheseProjetPptx } from "@/src/lib/pptx-automizer/generate-synthese-projet-pptx";
import { createAnalytic } from "@/src/lib/prisma/prisma-analytics-queries";
import { addProjetFiche, deleteProjetFiche } from "@/src/lib/prisma/prisma-projet-fiche-queries";
import { addContactToProjet, deleteContactFromProjet } from "@/src/lib/prisma/prisma-projet-sourcing-contact-queries";
import { getOtherAdmins, getUserProjetById } from "@/src/lib/prisma/prisma-user-projet-queries";
import {
  createOrUpdateProjet,
  deleteProjet,
  getProjetById,
  getProjetWithRelationsById,
  getPublicProjets,
  leaveProject,
  updateProjetVisibility,
  updateSourcingRexProjet,
} from "@/src/lib/prisma/prismaProjetQueries";
import { getUserById } from "@/src/lib/prisma/prismaUserQueries";
import {
  CURRENT_USER_ID,
  makePrismaError,
  mockCurrentUserRole,
  mockSession,
  PROJET_ID,
} from "@/src/tests/auth-helpers";

vi.mock("@/src/actions/collectivites/get-or-create-collectivite-from-form", () => ({
  getOrCreateCollectiviteFromForm: vi.fn(),
}));
vi.mock("@/src/lib/pptx-automizer/generate-synthese-projet-pptx", () => ({ generateSyntheseProjetPptx: vi.fn() }));
vi.mock("@/src/lib/prisma/prisma-analytics-queries");
vi.mock("@/src/lib/prisma/prisma-projet-fiche-queries");
vi.mock("@/src/lib/prisma/prisma-projet-sourcing-contact-queries");
vi.mock("@/src/lib/prisma/prisma-user-projet-queries");
vi.mock("@/src/lib/prisma/prismaProjetQueries");
vi.mock("@/src/lib/prisma/prismaUserQueries");

const getAnalyticEvents = () => vi.mocked(createAnalytic).mock.calls.map(([analytic]) => analytic.event_type);

beforeEach(() => {
  mockSession();
  mockCurrentUserRole(RoleProjet.ADMIN);
  vi.mocked(getUserById).mockResolvedValue({ id: CURRENT_USER_ID, is_agent_public: true } as never);
});

describe("upsertProjetAction", () => {
  const DATA = {
    nom: "Projet",
    typeEspace: "place",
    isPublic: false,
    adresse: { label: "1 rue du Test", banInfo: { id: "ban" } },
    collectivite: { banId: "ban", nomCommune: "Commune", codeInsee: "12345" },
  };
  const { UPDATE_PROJET, UPDATE_PROJET_SET_VISIBLE, UPDATE_PROJET_SET_INVISIBLE } = EventType;

  beforeEach(() => {
    vi.mocked(getOrCreateCollectiviteFromForm).mockResolvedValue(3);
    vi.mocked(createOrUpdateProjet).mockImplementation(
      async ({ isPublic }) => ({ id: PROJET_ID, is_public: isPublic }) as never,
    );
  });

  it("crée un projet sans vérifier de droits sur un projet existant", async () => {
    expect(await upsertProjetAction(DATA)).toMatchObject({ type: "success", message: "PROJET_UPSERTED" });
    expect(createOrUpdateProjet).toHaveBeenCalledWith({
      projetId: undefined,
      nomProjet: "Projet",
      typeEspace: "place",
      adresse: "1 rue du Test",
      adresse_all_infos: { id: "ban" },
      collectiviteId: 3,
      userId: CURRENT_USER_ID,
      isPublic: false,
    });
  });

  it.each([
    { label: "création privée", before: undefined, after: false, events: [UPDATE_PROJET] },
    { label: "création publique", before: undefined, after: true, events: [UPDATE_PROJET, UPDATE_PROJET_SET_VISIBLE] },
    { label: "visibilité inchangée", before: true, after: true, events: [UPDATE_PROJET] },
    { label: "projet rendu public", before: false, after: true, events: [UPDATE_PROJET, UPDATE_PROJET_SET_VISIBLE] },
    { label: "projet rendu privé", before: true, after: false, events: [UPDATE_PROJET, UPDATE_PROJET_SET_INVISIBLE] },
  ])("suit les événements d'analyse : $label", async ({ before, after, events }) => {
    vi.mocked(getProjetById).mockResolvedValue({ is_public: before } as never);
    await upsertProjetAction({ ...DATA, isPublic: after, projetId: before === undefined ? undefined : PROJET_ID });
    expect(getAnalyticEvents()).toEqual(events);
  });

  it("refuse un projet sans nom", async () => {
    expect(await upsertProjetAction({ ...DATA, nom: "" })).toMatchObject({ message: "PARSING_ERROR" });
    expect(createOrUpdateProjet).not.toHaveBeenCalled();
  });

  it("refuse de modifier un projet supprimé", async () => {
    vi.mocked(getProjetById).mockResolvedValue(null);
    expect(await upsertProjetAction({ ...DATA, projetId: PROJET_ID })).toMatchObject({
      message: "PROJET_UPDATE_UNAUTHORIZED",
    });
    expect(createOrUpdateProjet).not.toHaveBeenCalled();
  });
});

describe("deleteProjetAction", () => {
  it.each([
    { isPublic: false, events: [EventType.UPDATE_PROJET] },
    { isPublic: true, events: [EventType.UPDATE_PROJET, EventType.UPDATE_PROJET_SET_INVISIBLE] },
  ])("supprime un projet (public : $isPublic)", async ({ isPublic, events }) => {
    vi.mocked(deleteProjet).mockResolvedValue({ is_public: isPublic } as never);
    expect(await deleteProjetAction(PROJET_ID)).toEqual({ type: "success", message: "PROJET_DELETE" });
    expect(deleteProjet).toHaveBeenCalledWith(PROJET_ID, CURRENT_USER_ID);
    expect(getAnalyticEvents()).toEqual(events);
  });
});

describe("leaveProjetAction", () => {
  beforeEach(() => {
    vi.mocked(leaveProject).mockResolvedValue({} as never);
    vi.mocked(getOtherAdmins).mockResolvedValue([]);
  });

  it("empêche le seul administrateur de quitter le projet", async () => {
    expect(await leaveProjetAction(CURRENT_USER_ID, PROJET_ID)).toEqual({
      type: "error",
      message: "PROJET_MUST_HAVE_ONE_ADMIN",
    });
    expect(leaveProject).not.toHaveBeenCalled();
  });

  it("permet à un administrateur de partir s'il en reste un autre", async () => {
    vi.mocked(getOtherAdmins).mockResolvedValue([{}] as never);
    expect((await leaveProjetAction(CURRENT_USER_ID, PROJET_ID)).message).toBe("QUIT_PROJET");
  });

  it("permet à un lecteur de partir", async () => {
    mockCurrentUserRole(RoleProjet.LECTEUR);
    expect((await leaveProjetAction(CURRENT_USER_ID, PROJET_ID)).message).toBe("QUIT_PROJET");
  });
});

describe("getPublicProjetsAction", () => {
  it("refuse un utilisateur non connecté", async () => {
    mockSession(null);
    expect(await getPublicProjetsAction({})).toMatchObject({ message: "UNAUTHENTICATED", publicProjets: [] });
  });

  it("refuse un utilisateur qui n'est pas agent public", async () => {
    vi.mocked(getUserById).mockResolvedValue({ is_agent_public: false } as never);
    expect(await getPublicProjetsAction({})).toMatchObject({ message: "UNAUTHORIZED", publicProjets: [] });
    expect(getPublicProjets).not.toHaveBeenCalled();
  });

  it("renvoie les projets publics à un agent public", async () => {
    vi.mocked(getPublicProjets).mockResolvedValue([{ id: 2 }] as never);
    expect(await getPublicProjetsAction({ excludeProjetId: "1" })).toMatchObject({ publicProjets: [{ id: 2 }] });
    expect(getPublicProjets).toHaveBeenCalledWith({ excludeProjetId: 1 });
  });
});

describe("updateFichesProjetAction", () => {
  it.each([
    { typeFiche: TypeFiche.solution, typeUpdate: TypeUpdate.add, message: "FICHE_SOLUTION_ADDED_TO_PROJET" },
    { typeFiche: TypeFiche.solution, typeUpdate: TypeUpdate.delete, message: "FICHE_SOLUTION_REMOVED_FROM_PROJET" },
    { typeFiche: TypeFiche.diagnostic, typeUpdate: TypeUpdate.add, message: "FICHE_DIAGNOSTIC_ADDED_TO_PROJET" },
    { typeFiche: TypeFiche.diagnostic, typeUpdate: TypeUpdate.delete, message: "FICHE_DIAGNOSTIC_REMOVED_FROM_PROJET" },
  ])("$message", async ({ typeFiche, typeUpdate, message }) => {
    const result = await updateFichesProjetAction({ projetId: PROJET_ID, ficheId: "fiche", typeFiche, typeUpdate });
    expect(result).toMatchObject({ type: "success", message });

    const [calledQuery, otherQuery] =
      typeUpdate === TypeUpdate.add ? [addProjetFiche, deleteProjetFiche] : [deleteProjetFiche, addProjetFiche];
    expect(calledQuery).toHaveBeenCalledWith({
      projetId: PROJET_ID,
      ficheId: "fiche",
      typeFiche,
      userId: CURRENT_USER_ID,
    });
    expect(otherQuery).not.toHaveBeenCalled();
  });

  it("considère une fiche déjà retirée comme un succès", async () => {
    vi.mocked(deleteProjetFiche).mockRejectedValue(makePrismaError("P2025"));
    const result = await updateFichesProjetAction({
      projetId: PROJET_ID,
      ficheId: "fiche",
      typeFiche: TypeFiche.solution,
      typeUpdate: TypeUpdate.delete,
    });
    expect(result).toEqual({ type: "success", message: "FICHE_SOLUTION_REMOVED_FROM_PROJET", projet: null });
  });
});

describe("updateProjetVisibilityAction", () => {
  it.each([
    { visible: true, event: EventType.UPDATE_PROJET_SET_VISIBLE },
    { visible: false, event: EventType.UPDATE_PROJET_SET_INVISIBLE },
  ])("enregistre la visibilité $visible", async ({ visible, event }) => {
    vi.mocked(updateProjetVisibility).mockResolvedValue({ id: PROJET_ID } as never);
    expect((await updateProjetVisibilityAction(PROJET_ID, visible)).message).toBe("VISIBILITY_UPDATED");
    expect(updateProjetVisibility).toHaveBeenCalledWith(PROJET_ID, visible);
    expect(getAnalyticEvents()).toContain(event);
  });
});

describe("updateRexContactInProjetAction", () => {
  const CONTACT = { rexId: "rex", contactId: "1" };
  const OTHER_CONTACT = { rexId: "rex", contactId: "2" };

  it.each([
    { label: "ajoute", saved: null, typeUpdate: TypeUpdate.add, expected: [CONTACT] },
    {
      label: "n'ajoute pas en double",
      saved: [CONTACT, OTHER_CONTACT],
      typeUpdate: TypeUpdate.add,
      expected: [OTHER_CONTACT, CONTACT],
    },
    { label: "retire", saved: [CONTACT, OTHER_CONTACT], typeUpdate: TypeUpdate.delete, expected: [OTHER_CONTACT] },
  ])("$label un contact", async ({ saved, typeUpdate, expected }) => {
    vi.mocked(getProjetWithRelationsById).mockResolvedValue({ sourcing_rex: saved } as never);
    expect((await updateRexContactInProjetAction(PROJET_ID, { ...CONTACT }, typeUpdate)).type).toBe("success");
    expect(updateSourcingRexProjet).toHaveBeenCalledWith(PROJET_ID, expected);
  });
});

describe("updateUserContactInProjetAction", () => {
  const OTHER_PROJET_ID = 2;
  const mockContact = (contact: object) =>
    vi.mocked(getUserProjetById).mockResolvedValue({ id: 20, ...contact } as never);

  beforeEach(() => {
    vi.mocked(getProjetWithRelationsById).mockResolvedValue({ id: PROJET_ID } as never);
    mockContact({ projet_id: OTHER_PROJET_ID, projet: { is_public: true, deleted_at: null } });
  });

  it.each([
    {
      label: "d'un projet public",
      contact: { projet_id: OTHER_PROJET_ID, projet: { is_public: true, deleted_at: null } },
    },
    { label: "du projet lui-même", contact: { projet_id: PROJET_ID, projet: { is_public: false, deleted_at: null } } },
  ])("ajoute un contact $label", async ({ contact }) => {
    mockContact(contact);
    expect((await updateUserContactInProjetAction(PROJET_ID, 20, TypeUpdate.add)).type).toBe("success");
    expect(addContactToProjet).toHaveBeenCalledWith(PROJET_ID, 20, CURRENT_USER_ID);
  });

  it.each([
    { label: "privé", projet: { is_public: false, deleted_at: null } },
    { label: "sans visibilité définie", projet: { is_public: null, deleted_at: null } },
    { label: "public mais supprimé", projet: { is_public: true, deleted_at: new Date() } },
  ])("refuse d'ajouter un contact d'un autre projet $label", async ({ projet }) => {
    mockContact({ projet_id: OTHER_PROJET_ID, projet });
    expect(await updateUserContactInProjetAction(PROJET_ID, 20, TypeUpdate.add)).toEqual({
      type: "error",
      message: "PROJET_UPDATE_UNAUTHORIZED",
    });
    expect(addContactToProjet).not.toHaveBeenCalled();
  });

  it("permet de retirer un contact dont le projet est devenu privé", async () => {
    mockContact({ projet_id: OTHER_PROJET_ID, projet: { is_public: false, deleted_at: null } });
    expect((await updateUserContactInProjetAction(PROJET_ID, 20, TypeUpdate.delete)).type).toBe("success");
    expect(deleteContactFromProjet).toHaveBeenCalledWith(PROJET_ID, 20);
  });

  it("considère un contact déjà retiré comme un succès", async () => {
    vi.mocked(deleteContactFromProjet).mockRejectedValue(makePrismaError("P2025"));
    expect((await updateUserContactInProjetAction(PROJET_ID, 20, TypeUpdate.delete)).type).toBe("success");
  });

  it("renvoie les autres erreurs de suppression", async () => {
    vi.mocked(deleteContactFromProjet).mockRejectedValue(makePrismaError("P2003"));
    expect((await updateUserContactInProjetAction(PROJET_ID, 20, TypeUpdate.delete)).message).toBe("TECHNICAL_ERROR");
  });

  it("refuse un contact inexistant", async () => {
    vi.mocked(getUserProjetById).mockResolvedValue(null);
    expect((await updateUserContactInProjetAction(PROJET_ID, 20, TypeUpdate.add)).message).toBe(
      "PROJET_UPDATE_UNAUTHORIZED",
    );
  });
});

describe("exportSyntheseProjetAction", () => {
  const FORM_DATA = {
    includeCarteLcz: true,
    includeClimadiag: false,
    diagnosticIds: [],
    includeAnalyseSimplifiee: false,
    solutionIds: ["a"],
    estimationId: 10,
    aideIds: [5],
  };

  beforeEach(() => {
    vi.mocked(getProjetWithRelationsById).mockResolvedValue({
      id: PROJET_ID,
      nom: "Mon projet",
      fiches: [
        { type: FicheType.SOLUTION, fiche_id: "a" },
        { type: FicheType.SOLUTION, fiche_id: "b" },
      ],
      estimations: [{ id: 10 }, { id: 11 }],
      projetAides: [{ aideId: 5 }, { aideId: 6 }],
    } as never);
    vi.mocked(generateSyntheseProjetPptx).mockResolvedValue(Buffer.from("pptx"));
  });

  it("renvoie le fichier et trace ce qui a été inclus ou exclu", async () => {
    const result = await exportSyntheseProjetAction(PROJET_ID, FORM_DATA);
    expect(result).toMatchObject({ type: "success", fileBase64: Buffer.from("pptx").toString("base64") });
    expect(result.filename).toMatch(/^Synthèse-PFMV-Mon_projet-\d{8}\.pptx$/);
    expect(createAnalytic).toHaveBeenCalledWith(
      expect.objectContaining({
        event_type: EventType.DOWNLOAD_PROJET_SYNTHESE,
        context: expect.objectContaining({
          fichesSolutionsIncluded: ["a"],
          fichesSolutionsExcluded: ["b"],
          estimationChosen: [10],
          estimationsExcluded: [11],
          aidesIncluded: [5],
          aidesExcluded: [6],
        }),
      }),
    );
  });

  it.each([{ estimationId: 999 }, { aideIds: [5, 999] }])(
    "refuse des données d'un autre projet : %o",
    async (foreignData) => {
      expect(await exportSyntheseProjetAction(PROJET_ID, { ...FORM_DATA, ...foreignData })).toEqual({
        type: "error",
        message: "UNAUTHORIZED",
        fileBase64: null,
      });
      expect(generateSyntheseProjetPptx).not.toHaveBeenCalled();
    },
  );
});
