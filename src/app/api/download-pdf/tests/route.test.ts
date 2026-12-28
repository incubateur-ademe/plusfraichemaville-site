import { beforeEach, describe, expect, it, vi } from "vitest";
import { GET } from "../route";
import { customCaptureException } from "@/src/lib/sentry/sentryCustomMessage";

const PDF_URL = "https://cdn.plusfraichemaville.fr/dossier/guide.pdf";

const download = (url?: string) =>
  GET(new Request(`http://localhost/api/download-pdf${url ? `?url=${encodeURIComponent(url)}` : ""}`));

describe("GET /api/download-pdf", () => {
  beforeEach(() => {
    vi.mocked(fetch).mockResolvedValue(new Response("contenu"));
  });

  it.each([PDF_URL, "https://pfmv-cms-prod.s3.fr-par.scw.cloud/guide.pdf"])("télécharge %s", async (url) => {
    const response = await download(url);
    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toBe("application/pdf");
    expect(response.headers.get("Content-Disposition")).toBe('attachment; filename="guide.pdf"');
    expect(await response.text()).toBe("contenu");
  });

  it.each([
    undefined,
    "pas-une-url",
    "file:///etc/passwd",
    "http://localhost:3000/secret",
    "https://exemple.fr/guide.pdf",
    "https://cdn.plusfraichemaville.fr.exemple.fr/guide.pdf",
    "https://cdn.plusfraichemaville.fr@exemple.fr/guide.pdf",
  ])("n'appelle jamais l'URL non autorisée %s", async (url) => {
    expect((await download(url)).status).toBe(400);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("signale un fichier introuvable", async () => {
    vi.mocked(fetch).mockResolvedValue(new Response(null, { status: 404 }));
    expect((await download(PDF_URL)).status).toBe(400);
  });

  it("signale une erreur réseau et l'envoie à Sentry", async () => {
    vi.mocked(fetch).mockRejectedValue(new Error("Erreur simulée"));
    expect((await download(PDF_URL)).status).toBe(500);
    expect(customCaptureException).toHaveBeenCalledOnce();
  });
});
