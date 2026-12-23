import { describe, expect, it } from "vitest";
import { TypeFiche } from "@/src/helpers/common";
import {
  COUT_AVERAGE,
  COUT_CHEAP,
  COUT_EXPENSIVE,
  getCoutFiche,
  getLabelCoutFournitureByQuantite,
} from "@/src/helpers/cout/cout-fiche-solution";
import type { FicheSolutionCardData } from "@/src/lib/strapi/types/api/fiche-solution";

describe("getCoutFiche", () => {
  it.each([
    { type: TypeFiche.solution, min: 300, max: 500, expected: COUT_CHEAP },
    { type: TypeFiche.solution, min: 301, max: 501, expected: COUT_AVERAGE },
    { type: TypeFiche.solution, min: 1000, max: 1002, expected: COUT_EXPENSIVE },
    { type: TypeFiche.diagnostic, min: 5000, max: 5000, expected: COUT_CHEAP },
    { type: TypeFiche.diagnostic, min: 15000, max: 15000, expected: COUT_AVERAGE },
  ])("classe une fiche $type entre $min et $max € selon le coût moyen", ({ type, min, max, expected }) => {
    expect(getCoutFiche(type, min, max)).toBe(expected);
  });

  it("classe toujours un coût au MWh comme coûteux", () => {
    expect(getCoutFiche(TypeFiche.solution, 1, 2, "megaWattHeure")).toBe(COUT_EXPENSIVE);
  });

  it("accepte un coût nul mais pas un coût absent", () => {
    expect(getCoutFiche(TypeFiche.solution, 0, 0)).toBe(COUT_CHEAP);
    expect(getCoutFiche(TypeFiche.solution, null, 100)).toBeNull();
  });
});

describe("getLabelCoutFournitureByQuantite", () => {
  it("gère les coûts absents et la quantité nulle", () => {
    const fiche = { cout_minimum: 10, cout_maximum: 20 } as FicheSolutionCardData;
    expect(getLabelCoutFournitureByQuantite({} as FicheSolutionCardData, 5)).toBe("Coût non disponible");
    expect(getLabelCoutFournitureByQuantite(fiche, 0)).toBe("0 €");
    expect(getLabelCoutFournitureByQuantite(fiche, 5)).toBe("50 - 100 €");
  });
});
