import { describe, expect, it } from "vitest";
import { calculateCoeffsDiagnosticSimulation } from "@/src/lib/prisma/prismaCustomTypesHelper";
import {
  INDIEN_QUESTION_NOMBRE_ARBRES_VIEUX,
  INDIEN_QUESTION_REVETEMENT_PAVES,
  INDIEN_QUESTION_SURFACE_HERBACEE,
} from "@/src/helpers/indicateurs-environnementaux/indi-en-questions";

const herbacee = (quantite: number) => ({ questionCode: INDIEN_QUESTION_SURFACE_HERBACEE.code, quantite });
const paves = (quantite: number) => ({ questionCode: INDIEN_QUESTION_REVETEMENT_PAVES.code, quantite });
const arbresVieux = (quantite: number) => ({ questionCode: INDIEN_QUESTION_NOMBRE_ARBRES_VIEUX.code, quantite });

describe("calculateCoeffsDiagnosticSimulation", () => {
  it("pondère les coefficients par la surface et arrondit à deux décimales", () => {
    // Herbacée : 0.5 / 0.6 / 1. Pavés : 0.25 / 0.3 / 0.3.
    expect(calculateCoeffsDiagnosticSimulation([herbacee(75), paves(25)])).toEqual({
      coeffRafraichissementUrbain: 0.44,
      coeffBiodiversite: 0.53,
      coeffPermeabilite: 0.83,
      partCanopee: 0,
      partSurfaceVegetalisee: 75,
      partRevetementSol: 25,
      partFontainerie: 0,
      partToiture: 0,
    });
  });

  it("ne compte pas les arbres dans l'emprise au sol", () => {
    const result = calculateCoeffsDiagnosticSimulation([herbacee(1000), arbresVieux(1)]);
    expect(result.partSurfaceVegetalisee).toBe(100);
    expect(result.partCanopee).toBe(9);
    expect(result.coeffRafraichissementUrbain).toBe(0.59);
  });

  it("plafonne les coefficients à 1 et les parts à 100", () => {
    const result = calculateCoeffsDiagnosticSimulation([herbacee(10), arbresVieux(10)]);
    expect(result.coeffRafraichissementUrbain).toBe(1);
    expect(result.partCanopee).toBe(100);
  });

  it("renvoie 0 partout sans aucune surface", () => {
    expect(Object.values(calculateCoeffsDiagnosticSimulation([])).every((value) => value === 0)).toBe(true);
  });
});
