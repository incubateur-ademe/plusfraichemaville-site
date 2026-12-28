import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { headers } from "next/headers";
import { NextRequest } from "next/server";
import { GET as externalSearch } from "../external-search-climadiag-info/route";
import { GET as privateSearch } from "../search-climadiag-info/route";
import { GET as publicSearch } from "../search-climadiag-public-info/route";
import { searchClimadiagInfo } from "@/src/lib/prisma/prisma-climadiag-queries";
import { mockSession } from "@/src/tests/auth-helpers";

vi.mock("@/src/lib/prisma/prisma-climadiag-queries");
vi.mock("@/src/lib/prisma/prisma-user-projet-queries");

const TOKEN = "token-de-test";
const PREVISIONS = { 2030: 1, 2050: 2, 2100: 3 };
const CLIMADIAG = {
  code_insee: "12345",
  jours_tres_chauds_prevision: PREVISIONS,
  jours_vdc_prevision: null,
  nuits_chaudes_prevision: PREVISIONS,
};

const mockToken = (token?: string) =>
  vi.mocked(headers).mockResolvedValue(new Headers(token ? { "X-AUTH-TOKEN": token } : {}) as never);

const search = (get: (request: NextRequest) => Promise<Response>, query: string) =>
  get(new NextRequest(`http://localhost/api/climadiag?${query}`));

beforeEach(() => {
  mockSession();
  vi.stubEnv("PFAT_CLIMADIAG_API_TOKEN", TOKEN);
  mockToken(TOKEN);
  vi.mocked(searchClimadiagInfo).mockResolvedValue([CLIMADIAG] as never);
});
afterEach(() => vi.unstubAllEnvs());

describe.each([
  { label: "externe", get: externalSearch },
  { label: "connectée", get: privateSearch },
  { label: "publique", get: publicSearch },
])("recherche Climadiag $label", ({ get }) => {
  it("retire les accents et sépare les mots", async () => {
    expect((await search(get, "search=Saint  Étienne&limit=5")).status).toBe(200);
    expect(searchClimadiagInfo).toHaveBeenCalledWith(["Saint", "Etienne"], 5);
  });

  it("limite à 15 résultats par défaut", async () => {
    await search(get, "search=paris");
    expect(searchClimadiagInfo).toHaveBeenCalledWith(["paris"], 15);
  });

  it.each(["", "search=pa", "search=paris&limit=-1", "search=paris&limit=21"])(
    "refuse les paramètres « %s »",
    async (query) => {
      expect((await search(get, query)).status).toBe(400);
      expect(searchClimadiagInfo).not.toHaveBeenCalled();
    },
  );
});

describe("données renvoyées", () => {
  it("la recherche publique ne donne que les prévisions 2030", async () => {
    expect(await (await search(publicSearch, "search=paris")).json()).toEqual([
      { ...CLIMADIAG, jours_tres_chauds_prevision: { 2030: 1 }, nuits_chaudes_prevision: { 2030: 1 } },
    ]);
  });

  it("la recherche connectée donne toutes les prévisions", async () => {
    expect(await (await search(privateSearch, "search=paris")).json()).toEqual([CLIMADIAG]);
  });
});

describe("token de la recherche externe", () => {
  it.each([undefined, "mauvais-token"])("refuse le token %s", async (token) => {
    mockToken(token);
    expect((await search(externalSearch, "search=paris")).status).toBe(401);
    expect(searchClimadiagInfo).not.toHaveBeenCalled();
  });

  it("refuse tout le monde si le token n'est pas configuré", async () => {
    vi.stubEnv("PFAT_CLIMADIAG_API_TOKEN", undefined);
    mockToken(undefined);
    expect((await search(externalSearch, "search=paris")).status).toBe(401);
  });
});
