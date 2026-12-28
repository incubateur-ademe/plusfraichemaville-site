import { readdirSync } from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { CURRENT_USER_ID, mockSession } from "@/src/tests/auth-helpers";
import { GET as getAideDecisionFirstStep } from "../get-aide-decision-first-step/route";
import { GET as getAideDecisionStep } from "../get-aide-decision-step/route";
import { GET as getAideByAideId } from "../get-aides-territoires-aide-by-aide-id/route";
import { GET as getAideByAideTerritoireId } from "../get-aides-territoires-aide-by-aide-territoire-id/route";
import { GET as getAvailableProjets } from "../get-available-projets-for-user/route";
import { GET as getClimadiagForUserProjects } from "../get-climadiag-info-for-user-projects/route";
import { GET as getPublicProjet } from "../get-public-projet-by-id/route";
import { GET as searchAides } from "../search-aides-for-projet/route";
import { GET as searchClimadiag } from "../search-climadiag-info/route";
import { fetchAideFromAidesTerritoiresById } from "@/src/lib/aidesTerritoires/fetch";
import { getClimadiagInfoFromCodeInsee, searchClimadiagInfo } from "@/src/lib/prisma/prisma-climadiag-queries";
import { getAideById } from "@/src/lib/prisma/prismaAideQueries";
import { getProjetWithRelationsById, getPublicProjetById, getUserProjets } from "@/src/lib/prisma/prismaProjetQueries";
import { getUserById } from "@/src/lib/prisma/prismaUserQueries";
import { getAideDecisionBySlug, getAideDecisionFirstSteps } from "@/src/lib/strapi/queries/aideDecisionQueries";

vi.mock("@/src/lib/aidesTerritoires/fetch");
vi.mock("@/src/lib/prisma/prisma-climadiag-queries");
vi.mock("@/src/lib/prisma/prisma-user-projet-queries");
vi.mock("@/src/lib/prisma/prismaAideQueries");
vi.mock("@/src/lib/prisma/prismaCollectiviteQueries");
vi.mock("@/src/lib/prisma/prismaProjetQueries");
vi.mock("@/src/lib/prisma/prismaUserQueries");
vi.mock("@/src/lib/strapi/queries/aideDecisionQueries");
vi.mock("@/src/lib/strapi/queries/fichesSolutionsQueries");

/** Routes réservées aux utilisateurs connectés, avec des paramètres valides et la première donnée protégée. */
const SESSION_ROUTES: Record<
  string,
  { get: (request: NextRequest) => Promise<Response>; query: string; guarded: unknown }
> = {
  "get-aide-decision-first-step": { get: getAideDecisionFirstStep, query: "", guarded: getAideDecisionFirstSteps },
  "get-aide-decision-step": { get: getAideDecisionStep, query: "slug=etape", guarded: getAideDecisionBySlug },
  "get-aides-territoires-aide-by-aide-id": { get: getAideByAideId, query: "aideId=5", guarded: getAideById },
  "get-aides-territoires-aide-by-aide-territoire-id": {
    get: getAideByAideTerritoireId,
    query: "aideTerritoireId=5",
    guarded: fetchAideFromAidesTerritoiresById,
  },
  "get-available-projets-for-user": {
    get: getAvailableProjets,
    query: `userId=${CURRENT_USER_ID}`,
    guarded: getUserById,
  },
  "get-climadiag-info-for-user-projects": {
    get: getClimadiagForUserProjects,
    query: `userId=${CURRENT_USER_ID}`,
    guarded: getUserProjets,
  },
  "get-public-projet-by-id": { get: getPublicProjet, query: "projetId=1", guarded: getPublicProjetById },
  "search-aides-for-projet": { get: searchAides, query: "projetId=1", guarded: getProjetWithRelationsById },
  "search-climadiag-info": { get: searchClimadiag, query: "search=paris", guarded: searchClimadiagInfo },
};

/** Routes protégées par un token, testées dans leur propre fichier. */
const TOKEN_ROUTES = ["external-search-climadiag-info", "revalidate-cache"];

/** Routes volontairement accessibles sans être connecté. */
const PUBLIC_ROUTES = [
  "auth/[...nextauth]",
  "download-pdf",
  "fuzzy-search",
  "get-fiche-diagnostic",
  "get-fiches-diagnostic",
  "get-fiches-solutions",
  "get-fiches-solutions-complete",
  "get-rex-aquagir",
  "get-rex-by-slug",
  "get-rex-with-contacts-by-id",
  "search-climadiag-public-info",
  "stats",
];

const sessionCases = Object.entries(SESSION_ROUTES).map(([route, config]) => ({ route, ...config }));

describe("accès aux routes API", () => {
  beforeEach(() => {
    mockSession();
    vi.mocked(getUserProjets).mockResolvedValue([]);
    vi.mocked(getAideDecisionFirstSteps).mockResolvedValue([]);
    vi.mocked(getClimadiagInfoFromCodeInsee).mockResolvedValue([]);
    vi.mocked(searchClimadiagInfo).mockResolvedValue([]);
  });

  it("chaque route est déclarée dans ce fichier", () => {
    const routes = readdirSync("src/app/api", { recursive: true, encoding: "utf8" })
      .map((file) => file.replaceAll("\\", "/"))
      .filter((file) => file.endsWith("/route.ts"))
      .map((file) => file.replace("/route.ts", ""));

    expect([...Object.keys(SESSION_ROUTES), ...TOKEN_ROUTES, ...PUBLIC_ROUTES].sort()).toEqual(routes.sort());
  });

  it.each(sessionCases)("$route refuse un utilisateur non connecté", async ({ route, get, query, guarded }) => {
    mockSession(null);
    expect((await get(new NextRequest(`http://localhost/api/${route}?${query}`))).status).toBe(401);
    expect(guarded).not.toHaveBeenCalled();
  });

  it.each(sessionCases)("$route interroge les données si l'utilisateur est connecté", async (testCase) => {
    await testCase.get(new NextRequest(`http://localhost/api/${testCase.route}?${testCase.query}`));
    expect(testCase.guarded).toHaveBeenCalled();
  });
});
