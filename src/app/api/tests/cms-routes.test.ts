import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET as fuzzySearch } from "../fuzzy-search/route";
import { GET as getAideDecisionStep } from "../get-aide-decision-step/route";
import { GET as getFicheDiagnostic } from "../get-fiche-diagnostic/route";
import { GET as getFichesDiagnostic } from "../get-fiches-diagnostic/route";
import { GET as getFichesSolutions } from "../get-fiches-solutions/route";
import { GET as getFichesSolutionsComplete } from "../get-fiches-solutions-complete/route";
import { GET as getRexAquagir } from "../get-rex-aquagir/route";
import { GET as getRexBySlug } from "../get-rex-by-slug/route";
import { GET as getRexWithContacts } from "../get-rex-with-contacts-by-id/route";
import { getAideDecisionBySlug, getAideDecisionHistoryBySlug } from "@/src/lib/strapi/queries/aideDecisionQueries";
import { getAllFichesDiagnostic, getFicheDiagnosticById } from "@/src/lib/strapi/queries/fiches-diagnostic-queries";
import {
  getAllFichesSolutions,
  getFicheSolutionByIds,
  getFicheSolutionByIdsComplete,
} from "@/src/lib/strapi/queries/fichesSolutionsQueries";
import { getRetoursExperiencesDiag } from "@/src/lib/strapi/queries/retour-experience-diag-queries";
import {
  getAquagirRetoursExperiences,
  getRetourExperienceBySlug,
  getRetoursExperiencesWithContactsById,
  getSearchableRetoursExperiences,
} from "@/src/lib/strapi/queries/retoursExperienceQueries";
import { getAllWebinaires } from "@/src/lib/strapi/queries/webinaires-queries";
import { mockSession } from "@/src/tests/auth-helpers";

vi.mock("@/src/lib/prisma/prisma-user-projet-queries");
vi.mock("@/src/lib/strapi/queries/aideDecisionQueries");
vi.mock("@/src/lib/strapi/queries/fiches-diagnostic-queries");
vi.mock("@/src/lib/strapi/queries/fichesSolutionsQueries");
vi.mock("@/src/lib/strapi/queries/retour-experience-diag-queries");
vi.mock("@/src/lib/strapi/queries/retoursExperienceQueries");
vi.mock("@/src/lib/strapi/queries/webinaires-queries");

const makeRequest = (params: Record<string, string> = {}) =>
  new NextRequest(`http://localhost/api/route?${new URLSearchParams(params)}`);

describe("fiches solutions", () => {
  it.each([
    { label: "carte", get: getFichesSolutions, query: getFicheSolutionByIds },
    { label: "complète", get: getFichesSolutionsComplete, query: getFicheSolutionByIdsComplete },
  ])("renvoie les fiches demandées ($label)", async ({ get, query }) => {
    vi.mocked(query).mockResolvedValue([{ documentId: "a" }] as never);
    const response = await get(makeRequest({ ficheSolutionIds: '["a"]' }));
    expect(await response.json()).toEqual([{ documentId: "a" }]);
    expect(query).toHaveBeenCalledWith(["a"]);
  });

  it("renvoie une liste vide sans identifiant (complète)", async () => {
    expect(await (await getFichesSolutionsComplete(makeRequest())).json()).toEqual([]);
  });

  // BUG CONNU : la route renvoie la chaîne "[]". Remplacer `it.fails` par `it` après correction.
  it.fails("renvoie une liste vide sans identifiant (carte)", async () => {
    expect(await (await getFichesSolutions(makeRequest())).json()).toEqual([]);
  });
});

describe("fiches diagnostic", () => {
  it("renvoie une fiche, ou null sans identifiant", async () => {
    vi.mocked(getFicheDiagnosticById).mockResolvedValue({ documentId: "a" } as never);
    expect(await (await getFicheDiagnostic(makeRequest({ ficheDiagnosticId: "a" }))).json()).toEqual({
      documentId: "a",
    });
    expect(await (await getFicheDiagnostic(makeRequest())).json()).toBeNull();
  });

  it("ignore les fiches introuvables d'une liste", async () => {
    vi.mocked(getFicheDiagnosticById).mockImplementation(
      async (id) => (id === "a" ? { documentId: "a" } : null) as never,
    );
    const response = await getFichesDiagnostic(makeRequest({ ficheDiagnosticIds: '["a","b"]' }));
    expect(await response.json()).toEqual([{ documentId: "a" }]);
    expect(await (await getFichesDiagnostic(makeRequest())).json()).toEqual([]);
  });
});

describe("retours d'expérience", () => {
  it.each([
    { label: "par slug", get: getRexBySlug, param: "rexSlug", query: getRetourExperienceBySlug },
    { label: "avec contacts", get: getRexWithContacts, param: "rexId", query: getRetoursExperiencesWithContactsById },
  ])("renvoie le retour d'expérience $label, ou null", async ({ get, param, query }) => {
    vi.mocked(query).mockResolvedValue({ documentId: "a" } as never);
    expect(await (await get(makeRequest({ [param]: "a" }))).json()).toEqual({ documentId: "a" });
    expect(query).toHaveBeenCalledWith("a");

    vi.mocked(query).mockResolvedValue(null as never);
    expect(await (await get(makeRequest({ [param]: "a" }))).json()).toBeNull();
    expect(await (await get(makeRequest())).json()).toBeNull();
  });

  it("met en forme les retours d'expérience pour Aquagir", async () => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    vi.mocked(getAquagirRetoursExperiences).mockResolvedValue([
      {
        documentId: "a",
        titre: "Titre",
        description: "Description",
        slug: "mon-rex",
        location: { properties: { citycode: "12345" } },
        publishedAt: null,
        solution_retour_experiences: [{ titre: "Solution", description: "arbres" }],
        image_principale: { url: "https://pfmv-cms-prod.s3.fr-par.scw.cloud/image.png" },
      },
    ] as never);
    const [rex] = await (await getRexAquagir()).json();
    expect(rex).toMatchObject({
      id: "a",
      titre: "Titre",
      codeInsee: "12345",
      image: "https://cdn.plusfraichemaville.fr/image.png",
    });
    expect(rex.url).toContain("mon-rex");
    expect(rex.contenu).toContain("Solution arbres");
  });
});

describe("get-aide-decision-step", () => {
  beforeEach(() => mockSession());

  it("renvoie l'étape et son historique", async () => {
    vi.mocked(getAideDecisionBySlug).mockResolvedValue({ slug: "etape" } as never);
    vi.mocked(getAideDecisionHistoryBySlug).mockResolvedValue([{ slug: "debut" }] as never);
    expect(await (await getAideDecisionStep(makeRequest({ slug: "etape" }))).json()).toEqual({
      etape: { slug: "etape" },
      historique: [{ slug: "debut" }],
    });
  });

  it("refuse une requête sans slug", async () => {
    expect((await getAideDecisionStep(makeRequest())).status).toBe(400);
  });
});

describe("fuzzy-search", () => {
  beforeEach(() => {
    vi.mocked(getSearchableRetoursExperiences).mockResolvedValue([]);
    vi.mocked(getRetoursExperiencesDiag).mockResolvedValue([]);
    vi.mocked(getAllFichesDiagnostic).mockResolvedValue([]);
    vi.mocked(getAllFichesSolutions).mockResolvedValue([
      { titre: "Végétaliser une façade", description_courte: "" },
      { titre: "Ombrière", description_courte: "" },
    ] as never);
    vi.mocked(getAllWebinaires).mockResolvedValue([
      { titre: "Agir en ville", description: "Façade et toiture" },
    ] as never);
  });

  it("cherche dans tous les contenus sans tenir compte des accents ni de la casse", async () => {
    const results = await (await fuzzySearch(makeRequest({ q: "FACADE" }))).json();
    expect(results.fichesSolutions.map((fiche: { titre: string }) => fiche.titre)).toEqual(["Végétaliser une façade"]);
    expect(results.webinaires).toHaveLength(1);
    expect(results.retoursExperience).toEqual([]);
  });

  it.each<Record<string, string>>([{}, { q: "arbre", limit: "-1" }, { q: "arbre", limit: "21" }])(
    "refuse les paramètres %o",
    async (params) => {
      expect((await fuzzySearch(makeRequest(params))).status).toBe(400);
    },
  );
});
