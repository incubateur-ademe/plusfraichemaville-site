import { describe, expect, it } from "vitest";
import {
  computePriceEstimationFicheSolution,
  computePriceEstimationSimpleFicheSolution,
  getLastCompletedEstimation,
  isFicheSolutionEstimated,
} from "@/src/helpers/estimation";
import type {
  EstimationFicheSolution,
  EstimationMateriau,
  EstimationWithAides,
} from "@/src/lib/prisma/prismaCustomTypes";
import type { FicheSolution } from "@/src/lib/strapi/types/api/fiche-solution";

const makeEstimationMateriau = (values: Partial<EstimationMateriau>): EstimationMateriau => ({
  materiau_id: "a",
  quantite: 0,
  cout_investissement_override: null,
  cout_entretien_override: null,
  ...values,
});

const makeEstimationFiche = (values: Partial<EstimationFicheSolution> = {}) =>
  ({
    quantite: null,
    cout_investissement_override: null,
    cout_entretien_override: null,
    estimation_materiaux: [],
    ...values,
  }) as EstimationFicheSolution;

describe("computePriceEstimationSimpleFicheSolution", () => {
  const fiche = {
    cout_minimum: 10,
    cout_maximum: 20,
    cout_minimum_entretien: 1,
    cout_maximum_entretien: 2,
  } as FicheSolution;

  it("multiplie les coûts par la quantité", () => {
    expect(computePriceEstimationSimpleFicheSolution(fiche, makeEstimationFiche({ quantite: 5 }))).toEqual({
      fourniture: { min: 50, max: 100 },
      entretien: { min: 5, max: 10 },
    });
  });

  it("utilise les coûts saisis à la place du calcul, même à 0", () => {
    const estimation = makeEstimationFiche({
      quantite: 5,
      cout_investissement_override: 300,
      cout_entretien_override: 0,
    });
    expect(computePriceEstimationSimpleFicheSolution(fiche, estimation)).toEqual({
      fourniture: { min: 300, max: 300 },
      entretien: { min: 0, max: 0 },
    });
  });

  it("compte 0 quand la quantité ou les coûts sont absents", () => {
    const zero = { fourniture: { min: 0, max: 0 }, entretien: { min: 0, max: 0 } };
    expect(computePriceEstimationSimpleFicheSolution(fiche, makeEstimationFiche())).toEqual(zero);
    expect(
      computePriceEstimationSimpleFicheSolution({} as FicheSolution, makeEstimationFiche({ quantite: 5 })),
    ).toEqual(zero);
  });
});

describe("computePriceEstimationFicheSolution", () => {
  const makeMateriau = (documentId: string) => ({
    documentId,
    cout_minimum_fourniture: 10,
    cout_maximum_fourniture: 20,
    cout_minimum_entretien: 1,
    cout_maximum_entretien: 2,
  });
  const fiche = { materiaux: [makeMateriau("a"), makeMateriau("b"), makeMateriau("c")] } as FicheSolution;

  it("additionne les matériaux, avec ou sans coût saisi, et ignore ceux qui ne sont pas estimés", () => {
    const materiaux = [
      makeEstimationMateriau({ materiau_id: "a", quantite: 2 }),
      makeEstimationMateriau({ materiau_id: "b", quantite: 3, cout_investissement_override: 100 }),
    ];
    expect(computePriceEstimationFicheSolution(fiche, materiaux)).toEqual({
      fourniture: { min: 120, max: 140 },
      entretien: { min: 5, max: 10 },
    });
  });
});

describe("isFicheSolutionEstimated", () => {
  it.each([
    { label: "rien n'est saisi", values: {}, expected: false },
    { label: "une quantité est saisie", values: { quantite: 1 }, expected: true },
    { label: "un coût est saisi à 0", values: { cout_entretien_override: 0 }, expected: true },
  ])("$expected quand $label", ({ values, expected }) => {
    expect(!!isFicheSolutionEstimated(makeEstimationFiche(values))).toBe(expected);
  });

  it("tient compte des matériaux", () => {
    const withMateriau = (values: Partial<EstimationMateriau>) =>
      makeEstimationFiche({ estimation_materiaux: [makeEstimationMateriau(values)] as never });
    expect(!!isFicheSolutionEstimated(withMateriau({ quantite: 0 }))).toBe(false);
    expect(!!isFicheSolutionEstimated(withMateriau({ quantite: 4 }))).toBe(true);
  });
});

describe("getLastCompletedEstimation", () => {
  const makeEstimation = (id: number, updatedAt: string, quantite: number) =>
    ({
      id,
      updated_at: new Date(updatedAt),
      estimations_fiches_solutions: [makeEstimationFiche({ quantite })],
    }) as EstimationWithAides;

  it("renvoie la plus récente parmi les estimations complètes", () => {
    const estimations = [
      makeEstimation(1, "2026-01-01", 1),
      makeEstimation(2, "2026-02-01", 1),
      makeEstimation(3, "2026-03-01", 0),
    ];
    expect(getLastCompletedEstimation(estimations)?.id).toBe(2);
  });

  it("renvoie null sans estimation", () => {
    expect(getLastCompletedEstimation([])).toBeNull();
    expect(getLastCompletedEstimation(undefined)).toBeNull();
  });
});
