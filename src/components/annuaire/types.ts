import { TypeEspaceCode } from "@/src/helpers/type-espace-filter";
import { LatLngTuple } from "@/src/types/global";
import { RetourExperienceContact } from "@/src/lib/strapi/types/api/retour-experience";

type Coordinates = [number, number];

interface Geometry {
  type: "Point";
  coordinates: Coordinates;
}

export const ZOOM_LEVELS = {
  housenumber: 18,
  street: 16,
  locality: 14,
  municipality: 12,
} as const;

export type ZoomLevelKey = keyof typeof ZOOM_LEVELS;

export interface AddressProperties {
  label: string;
  score: number;
  housenumber: string;
  id: string;
  type: "housenumber";
  name: string;
  postcode: string;
  citycode: string;
  x: number;
  y: number;
  city: string;
  context: string;
  importance: number;
  street: string;
}

export interface GeoJsonAdresse {
  type: "Feature";
  geometry: Geometry;
  properties: AddressProperties;
}

export type CustomMarker = {
  geocode: LatLngTuple;
  type: "in-progress" | "rex" | "ma-collectivite";
  idProjet?: string | number;
  projet?: {
    typeEspace?: TypeEspaceCode | TypeEspaceCode[];
    budget?: number;
  };
};

export type CustomMarkerType = CustomMarker["type"];

// Contact d'un retour d'expérience tel que renvoyé par Strapi (l'`id` d'un composant est un `ID` GraphQL : une chaîne).
export type StrapiAnnuaireContact = RetourExperienceContact;

// Contact sauvegardé dans `projet.sourcing_rex` (JSON),
// ex. `{ "rexId": "fm5jlqzlc1pox08p4c9o9ell", "contactId": "235" }`.
export type RexContactId = { rexId: string; contactId: string };

export type AnnuaireContact = {
  uniqueId: string;
  typeContact: StrapiAnnuaireContact["type_de_contact"];
  label?: string | null;
  telephone?: string | null;
  email?: string | null;
  siteInternet?: string | null;
} & (
  | {
      type: "rex";
      id: RexContactId;
      sousTypeContact: StrapiAnnuaireContact["sous_type_de_contact"];
      rex?: { nom: string; cout?: string; region?: string | null; slug: string };
    }
  | {
      type: "in-progress";
      userProjetId: number;
      nomCollectivite?: string | null;
      poste?: string | null;
      projet?: {
        nom: string;
        region: string | null;
        typeEspace?: string | null;
      };
    }
);

export type AnnuaireContactTypeMap = {
  code: StrapiAnnuaireContact["sous_type_de_contact"] | StrapiAnnuaireContact["type_de_contact"];
  label: string;
};
