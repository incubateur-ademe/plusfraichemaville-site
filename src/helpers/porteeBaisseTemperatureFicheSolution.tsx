import type { Enum_Fichesolution_Portee_Baisse_Temperature } from "@/src/generated/strapi/graphql";

type PorteeBaisseTemperatureFicheSolution = {
  code: Enum_Fichesolution_Portee_Baisse_Temperature;
  label: string;
};

const PORTEE_AIR: PorteeBaisseTemperatureFicheSolution = {
  code: "air",
  label: "Baisse médiane de la température de l’air",
};

const PORTEE_SURFACE: PorteeBaisseTemperatureFicheSolution = {
  code: "surface",
  label: "Baisse médiane de la température de surface",
};

const PORTEE_INTERIEUR: PorteeBaisseTemperatureFicheSolution = {
  code: "interieur",
  label: "Baisse médiane de la température intérieure",
};

const PORTEE_RESSENTIE: PorteeBaisseTemperatureFicheSolution = {
  code: "ressentie",
  label: "Baisse maximale attendue de la température ressentie",
};

export const ALL_PORTEES_BAISSE_TEMPERATURE_FICHE_SOLUTION: PorteeBaisseTemperatureFicheSolution[] = [
  PORTEE_AIR,
  PORTEE_SURFACE,
  PORTEE_INTERIEUR,
  PORTEE_RESSENTIE,
];

export const getPorteeBaisseTemperatureLabelFromCode = (porteeCode?: string | null) =>
  ALL_PORTEES_BAISSE_TEMPERATURE_FICHE_SOLUTION.find((portee) => porteeCode === portee.code)?.label || PORTEE_AIR.label;
