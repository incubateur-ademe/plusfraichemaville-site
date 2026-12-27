import { beforeEach, describe, expect, it, vi } from "vitest";
import { getOrCreateCollectiviteFromForm } from "../get-or-create-collectivite-from-form";
import { fetchCommuneFromBanApi, fetchCommuneFromBanApiWithRetry } from "@/src/lib/adresseApi/fetch";
import { getCommuneByInsee } from "@/src/lib/prisma/prisma-commune-queries";
import {
  createCollectiviteByName,
  createCollectiviteFromCommune,
  getCollectiviteByCodeInsee,
  getCollectiviteById,
  getOrCreateCollectivite,
  updateCollectiviteWithBanInfo,
} from "@/src/lib/prisma/prismaCollectiviteQueries";

vi.mock("@/src/lib/adresseApi/fetch");
vi.mock("@/src/lib/prisma/prisma-commune-queries");
vi.mock("@/src/lib/prisma/prismaCollectiviteQueries");

const USER_ID = "user";
const DATA = { banId: "ban", nomCommune: "Commune", codeInsee: "12345" };
const ADDRESS = { banId: "ban", codeInsee: "12345" };
const COMPLETE = { id: 3, nom: "Commune", code_insee: "12345", code_postal: "12000" };
const INCOMPLETE = { ...COMPLETE, code_postal: null };

describe("getOrCreateCollectiviteFromForm", () => {
  beforeEach(() => {
    vi.mocked(fetchCommuneFromBanApi).mockResolvedValue([ADDRESS] as never);
    vi.mocked(fetchCommuneFromBanApiWithRetry).mockResolvedValue([{ banId: "autre" }, ADDRESS] as never);
  });

  describe("avec une collectivité déjà connue", () => {
    it("renvoie son identifiant sans appeler la BAN si elle est complète", async () => {
      vi.mocked(getCollectiviteById).mockResolvedValue(COMPLETE as never);
      expect(await getOrCreateCollectiviteFromForm({ ...DATA, id: 3 }, USER_ID)).toBe(3);
      expect(fetchCommuneFromBanApi).not.toHaveBeenCalled();
    });

    it("complète ses informations avec la BAN", async () => {
      vi.mocked(getCollectiviteById).mockResolvedValue(INCOMPLETE as never);
      expect(await getOrCreateCollectiviteFromForm({ ...DATA, id: 3 }, USER_ID)).toBe(3);
      expect(updateCollectiviteWithBanInfo).toHaveBeenCalledWith(3, ADDRESS);
    });

    it("renvoie son identifiant même si la mise à jour échoue", async () => {
      vi.mocked(getCollectiviteById).mockResolvedValue(INCOMPLETE as never);
      vi.mocked(updateCollectiviteWithBanInfo).mockRejectedValue(new Error("Erreur simulée"));
      expect(await getOrCreateCollectiviteFromForm({ ...DATA, id: 3 }, USER_ID)).toBe(3);
    });
  });

  it("utilise l'adresse de la BAN qui correspond au formulaire", async () => {
    vi.mocked(getOrCreateCollectivite).mockResolvedValue(COMPLETE as never);
    expect(await getOrCreateCollectiviteFromForm(DATA, USER_ID)).toBe(3);
    expect(getOrCreateCollectivite).toHaveBeenCalledWith(ADDRESS, USER_ID);
  });

  describe("quand la BAN ne répond pas", () => {
    beforeEach(() => {
      vi.mocked(fetchCommuneFromBanApiWithRetry).mockResolvedValue([]);
      vi.mocked(createCollectiviteFromCommune).mockResolvedValue({ id: 4 } as never);
      vi.mocked(createCollectiviteByName).mockResolvedValue({ id: 5 } as never);
    });

    it("utilise d'abord la collectivité ayant le même code INSEE", async () => {
      vi.mocked(getCollectiviteByCodeInsee).mockResolvedValue(COMPLETE as never);
      expect(await getOrCreateCollectiviteFromForm(DATA, USER_ID)).toBe(3);
    });

    it("sinon crée la collectivité depuis la table des communes", async () => {
      vi.mocked(getCommuneByInsee).mockResolvedValue({ nom: "Commune" } as never);
      expect(await getOrCreateCollectiviteFromForm(DATA, USER_ID)).toBe(4);
    });

    it("sinon crée la collectivité avec son nom", async () => {
      expect(await getOrCreateCollectiviteFromForm(DATA, USER_ID)).toBe(5);
      expect(createCollectiviteByName).toHaveBeenCalledWith("Commune", USER_ID);
    });
  });
});
