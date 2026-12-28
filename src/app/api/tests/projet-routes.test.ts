import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET as getAideByAideId } from "../get-aides-territoires-aide-by-aide-id/route";
import { GET as getAideByAideTerritoireId } from "../get-aides-territoires-aide-by-aide-territoire-id/route";
import { GET as getAvailableProjets } from "../get-available-projets-for-user/route";
import { GET as getClimadiagForUserProjects } from "../get-climadiag-info-for-user-projects/route";
import { GET as getPublicProjet } from "../get-public-projet-by-id/route";
import { CAT_JURIDIQUE_COMMUNE, CAT_JURIDIQUE_METROPOLE } from "@/src/helpers/categories-juridiques";
import { fetchAideFromAidesTerritoiresById } from "@/src/lib/aidesTerritoires/fetch";
import { getClimadiagInfoFromCodeInsee } from "@/src/lib/prisma/prisma-climadiag-queries";
import { getAideById } from "@/src/lib/prisma/prismaAideQueries";
import {
  getAvailableProjetsForEpci,
  getAvailableProjetsForSiren,
  getPublicProjetById,
  getUserProjets,
} from "@/src/lib/prisma/prismaProjetQueries";
import { getUserById, getUserWithCollectivites } from "@/src/lib/prisma/prismaUserQueries";
import { CURRENT_USER_ID, mockSession, OTHER_USER_ID } from "@/src/tests/auth-helpers";

vi.mock("@/src/lib/aidesTerritoires/fetch");
vi.mock("@/src/lib/prisma/prisma-climadiag-queries");
vi.mock("@/src/lib/prisma/prisma-user-projet-queries");
vi.mock("@/src/lib/prisma/prismaAideQueries");
vi.mock("@/src/lib/prisma/prismaProjetQueries");
vi.mock("@/src/lib/prisma/prismaUserQueries");

const makeRequest = (query: string) => new NextRequest(`http://localhost/api/route?${query}`);

const makeSirenInfo = (categorie: { code: string }) => ({
  siren: "111111111",
  uniteLegale: { categorieJuridiqueUniteLegale: categorie.code },
  adresseEtablissement: { codeCommuneEtablissement: "12345" },
});

beforeEach(() => mockSession());

describe("get-available-projets-for-user", () => {
  it("cherche dans toutes les communes pour un membre d'EPCI", async () => {
    vi.mocked(getUserById).mockResolvedValue({
      siren: "111111111",
      siren_info: makeSirenInfo(CAT_JURIDIQUE_METROPOLE),
    } as never);
    vi.mocked(getAvailableProjetsForEpci).mockResolvedValue([{ id: 1 }] as never);
    const response = await getAvailableProjets(makeRequest(`userId=${CURRENT_USER_ID}`));
    expect(await response.json()).toEqual([{ id: 1 }]);
    expect(getAvailableProjetsForEpci).toHaveBeenCalledWith("111111111", CURRENT_USER_ID);
    expect(getAvailableProjetsForSiren).not.toHaveBeenCalled();
  });

  it("cherche dans la seule structure de l'utilisateur sinon", async () => {
    vi.mocked(getUserById).mockResolvedValue({
      siren: "111111111",
      siren_info: makeSirenInfo(CAT_JURIDIQUE_COMMUNE),
    } as never);
    vi.mocked(getAvailableProjetsForSiren).mockResolvedValue([]);
    await getAvailableProjets(makeRequest(`userId=${CURRENT_USER_ID}`));
    expect(getAvailableProjetsForSiren).toHaveBeenCalledWith("111111111", CURRENT_USER_ID);
    expect(getAvailableProjetsForEpci).not.toHaveBeenCalled();
  });

  it("ne renvoie rien à un utilisateur sans SIREN", async () => {
    vi.mocked(getUserById).mockResolvedValue({ siren: null } as never);
    expect(await (await getAvailableProjets(makeRequest(`userId=${CURRENT_USER_ID}`))).json()).toEqual([]);
  });

  it("refuse de répondre pour un autre utilisateur", async () => {
    vi.mocked(getUserById).mockResolvedValue({ siren: "111111111" } as never);
    expect((await getAvailableProjets(makeRequest(`userId=${OTHER_USER_ID}`))).status).toBe(401);
    expect(getAvailableProjetsForSiren).not.toHaveBeenCalled();
  });

  it("refuse une requête sans utilisateur", async () => {
    expect((await getAvailableProjets(makeRequest(""))).status).toBe(400);
  });
});

describe("get-climadiag-info-for-user-projects", () => {
  const PROJETS = [
    { collectivite: { code_insee: "67890" } },
    { collectivite: { code_insee: "67890" } },
    { collectivite: { code_insee: null } },
  ];

  it.each([
    { label: "commune", sirenInfo: makeSirenInfo(CAT_JURIDIQUE_COMMUNE), expected: ["12345", "67890"] },
    { label: "EPCI", sirenInfo: makeSirenInfo(CAT_JURIDIQUE_METROPOLE), expected: ["111111111", "67890"] },
    { label: "structure inconnue", sirenInfo: null, expected: ["67890"] },
  ])("cherche la structure et les projets de l'utilisateur, sans doublon ($label)", async (testCase) => {
    vi.mocked(getUserProjets).mockResolvedValue(PROJETS as never);
    vi.mocked(getUserWithCollectivites).mockResolvedValue({ siren_info: testCase.sirenInfo } as never);
    vi.mocked(getClimadiagInfoFromCodeInsee).mockResolvedValue([]);
    await getClimadiagForUserProjects(makeRequest(`userId=${CURRENT_USER_ID}`));
    expect(getClimadiagInfoFromCodeInsee).toHaveBeenCalledWith(testCase.expected);
  });

  it("refuse de répondre pour un autre utilisateur", async () => {
    expect((await getClimadiagForUserProjects(makeRequest(`userId=${OTHER_USER_ID}`))).status).toBe(403);
    expect(getUserProjets).not.toHaveBeenCalled();
  });
});

describe("get-public-projet-by-id", () => {
  it("renvoie le projet public", async () => {
    vi.mocked(getPublicProjetById).mockResolvedValue({ id: 1 } as never);
    expect(await (await getPublicProjet(makeRequest("projetId=1"))).json()).toEqual({ id: 1 });
  });

  it("signale un projet introuvable ou un paramètre manquant", async () => {
    vi.mocked(getPublicProjetById).mockResolvedValue(null);
    expect((await getPublicProjet(makeRequest("projetId=1"))).status).toBe(422);
    expect((await getPublicProjet(makeRequest(""))).status).toBe(400);
  });
});

describe("aides Aides Territoires", () => {
  it("utilise l'identifiant Aides Territoires de l'aide enregistrée", async () => {
    vi.mocked(getAideById).mockResolvedValue({ id: 50, aideTerritoireId: 5 } as never);
    vi.mocked(fetchAideFromAidesTerritoiresById).mockResolvedValue({ id: 5 } as never);
    expect(await (await getAideByAideId(makeRequest("aideId=50"))).json()).toEqual({ id: 5 });
    expect(fetchAideFromAidesTerritoiresById).toHaveBeenCalledWith(5);
  });

  it("signale une aide enregistrée introuvable ou un paramètre manquant", async () => {
    vi.mocked(getAideById).mockResolvedValue(null);
    expect((await getAideByAideId(makeRequest("aideId=50"))).status).toBe(422);
    expect((await getAideByAideId(makeRequest(""))).status).toBe(400);
  });

  it.each(["", "aideTerritoireId=abc", "aideTerritoireId=1.5", "aideTerritoireId=-1"])(
    "refuse l'identifiant Aides Territoires « %s »",
    async (query) => {
      expect((await getAideByAideTerritoireId(makeRequest(query))).status).toBe(400);
      expect(fetchAideFromAidesTerritoiresById).not.toHaveBeenCalled();
    },
  );

  it("signale une erreur d'Aides Territoires", async () => {
    vi.mocked(fetchAideFromAidesTerritoiresById).mockResolvedValue(null);
    expect((await getAideByAideTerritoireId(makeRequest("aideTerritoireId=5"))).status).toBe(502);
  });
});
