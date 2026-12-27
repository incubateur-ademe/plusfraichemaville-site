import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { revalidateTag } from "next/cache";
import { headers } from "next/headers";
import { NextRequest } from "next/server";
import { POST } from "../route";

const mockAuthorization = (authorization?: string) =>
  vi.mocked(headers).mockResolvedValue(new Headers(authorization ? { authorization } : {}) as never);

const revalidate = (query = "", body?: object) =>
  POST(
    new NextRequest(`http://localhost/api/revalidate-cache${query}`, { method: "POST", body: JSON.stringify(body) }),
  );

describe("POST /api/revalidate-cache", () => {
  beforeEach(() => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    vi.stubEnv("CACHE_REVALIDATION_TOKEN", "token-de-test");
    mockAuthorization("Bearer token-de-test");
  });
  afterEach(() => vi.unstubAllEnvs());

  it.each([undefined, "Bearer mauvais-token", "token-de-test"])("refuse l'autorisation « %s »", async (value) => {
    mockAuthorization(value);
    expect((await revalidate("?tag=strapi")).status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  // BUG CONNU : sans variable d'environnement, « Bearer undefined » est accepté.
  // Remplacer `it.fails` par `it` après correction.
  it.fails("refuse tout le monde si le token n'est pas configuré", async () => {
    vi.stubEnv("CACHE_REVALIDATION_TOKEN", undefined);
    mockAuthorization("Bearer undefined");
    expect((await revalidate("?tag=strapi")).status).toBe(401);
  });

  it.each([
    { model: "webinaire", tag: "webinaires" },
    { model: "retourExperience", tag: "get-rex-aquagir" },
  ])("vide le cache $tag quand Strapi modifie un contenu $model", async ({ model, tag }) => {
    expect((await revalidate("", { model })).status).toBe(200);
    expect(vi.mocked(revalidateTag).mock.calls).toEqual([[tag, { expire: 0 }]]);
  });

  it("ne vide rien pour un autre contenu Strapi", async () => {
    expect((await revalidate("", { model: "autre" })).status).toBe(200);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it.each([
    { query: "?tag=mon-tag", tag: "mon-tag" },
    { query: "", tag: "strapi" },
  ])("vide le cache $tag lors d'un appel manuel", async ({ query, tag }) => {
    expect((await revalidate(query)).status).toBe(200);
    expect(vi.mocked(revalidateTag).mock.calls).toEqual([[tag, { expire: 0 }]]);
  });

  it("signale une erreur de Next.js", async () => {
    vi.mocked(revalidateTag).mockImplementation(() => {
      throw new Error("Erreur simulée");
    });
    expect((await revalidate()).status).toBe(500);
  });
});
