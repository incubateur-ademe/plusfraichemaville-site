import type { Enum_Retourexperience_Climat_Actuel } from "@/src/generated/strapi/graphql";

type ClimatRetourExperience = {
  code: Enum_Retourexperience_Climat_Actuel;
  label: string;
};

export const CLIMAT_MEDITERRANEEN: ClimatRetourExperience = {
  code: "mediterraneen",
  label: "Méditerranéen",
};
export const CLIMAT_OCEANIQUE: ClimatRetourExperience = {
  code: "oceanique",
  label: "Océanique",
};
export const CLIMAT_SEMI_ARIDE: ClimatRetourExperience = {
  code: "semi_aride",
  label: "Semi-aride",
};
export const CLIMAT_SEMI_CONTINENTAL: ClimatRetourExperience = {
  code: "semi_continental",
  label: "Semi-continental",
};
export const CLIMAT_EQUATORIAL: ClimatRetourExperience = {
  code: "equatorial",
  label: "Équatorial",
};

export const CLIMAT_TEMPERE: ClimatRetourExperience = {
  code: "tempere",
  label: "Tempéré",
};

export const CLIMAT_TROPICAL: ClimatRetourExperience = {
  code: "tropical",
  label: "Tropical",
};

const CLIMATS_RETOUR_EXPERIENCE = [
  CLIMAT_MEDITERRANEEN,
  CLIMAT_OCEANIQUE,
  CLIMAT_SEMI_ARIDE,
  CLIMAT_SEMI_CONTINENTAL,
  CLIMAT_EQUATORIAL,
  CLIMAT_TEMPERE,
  CLIMAT_TROPICAL,
];

export const getClimatLabelFromCode = (climatCode?: string | null) =>
  CLIMATS_RETOUR_EXPERIENCE.find((climat) => climat.code === climatCode)?.label || climatCode;
