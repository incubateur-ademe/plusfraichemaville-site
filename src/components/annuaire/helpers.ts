import {
  ProjetWithPublicRelations,
  UserProjetWithPublicInfos,
  UserProjetWithUserInfos,
} from "@/src/lib/prisma/prismaCustomTypes";
import { LatLngTuple } from "@/src/types/global";
import { AnnuaireMapClientProps } from "./map/annuaire-map-client";
import { CustomMarker, GeoJsonAdresse, AnnuaireContact, AnnuaireContactTypeMap, StrapiAnnuaireContact } from "./types";
import { prettyUserName } from "@/src/helpers/user";
import { getRegionLabelForProjet, getRegionLabelFromCode } from "@/src/helpers/regions";
import { formatNumberWithSpaces } from "@/src/helpers/common";
import { selectEspaceLabelByCode, TypeEspaceCode } from "@/src/helpers/type-espace-filter";
import { RetourExperienceWithContacts } from "@/src/lib/strapi/types/api/retour-experience";

export const getProjetCoordinates = (projet: ProjetWithPublicRelations): LatLngTuple => {
  const adresseInfo = projet.adresse_all_infos as unknown as GeoJsonAdresse | undefined;
  const coordinates = adresseInfo?.geometry.coordinates
    ? { latitude: adresseInfo.geometry.coordinates[1], longitude: adresseInfo.geometry.coordinates[0] }
    : { latitude: projet.collectivite.latitude, longitude: projet.collectivite.longitude };
  return [coordinates.latitude, coordinates.longitude] as LatLngTuple;
};

export const makeInProgressProjetsPositions = (inProgressProjets: ProjetWithPublicRelations[]): CustomMarker[] =>
  inProgressProjets
    .map((projet): CustomMarker | undefined => {
      const coordinates = getProjetCoordinates(projet);

      if (!coordinates[0] || !coordinates[1]) {
        return undefined;
      }

      return {
        geocode: [coordinates[0], coordinates[1]],
        type: "in-progress",
        idProjet: projet.id,
        projet: {
          typeEspace: projet.type_espace as TypeEspaceCode,
        },
      };
    })
    .filter((marker) => marker !== undefined);

export const makeRexMarkers = (rexProjets: RetourExperienceWithContacts[]): AnnuaireMapClientProps["markers"] =>
  rexProjets
    .filter((projet) => Boolean(projet.location as unknown as GeoJsonAdresse))
    .map((projet) => {
      const { coordinates } = (projet.location as unknown as GeoJsonAdresse).geometry;
      const geocode = [coordinates[1], coordinates[0]] as LatLngTuple;
      const typeEspace = projet.types_espaces as TypeEspaceCode[];

      return {
        geocode,
        type: "rex",
        idProjet: projet.documentId,
        projet: {
          typeEspace,
          budget: projet.cout_euro ?? undefined,
        },
      };
    });

export const contactsTypeMap: AnnuaireContactTypeMap[] = [
  { code: "collectivite", label: "Collectivité" },
  { code: "conseil", label: "Conseil" },
  { code: "structure_publique", label: "Structure publique" },
  { code: "conception_et_realisation", label: "Conception et réalisation" },
  { code: "concertation_citoyenne", label: "Concertation citoyenne" },
  { code: "recherche_et_innovation", label: "Recherche et innovation" },
  { code: "groupements", label: "Groupement" },
] as const;

export const getContactType = (code: AnnuaireContactTypeMap["code"]) =>
  contactsTypeMap.find((item) => item.code === code);

export type ContactTypeKeys = (typeof contactsTypeMap)[number]["code"];

export const getContactTypeLabelByCode = (code: ContactTypeKeys) =>
  contactsTypeMap.find((c) => c.code === code)?.label || code;

export const contactsSousTypeMap: AnnuaireContactTypeMap[] = [
  { code: "bureau_etude_ingenierie", label: "Bureau d'étude ingénierie" },
  { code: "bureau_etude_technique", label: "Bureau d'étude technique" },
  { code: "assistance_maitrise_ouvrage", label: "Assistance à maîtrise d'ouvrage" },
  { code: "agence_eau", label: "Agence de l'eau" },
  { code: "bailleur_social", label: "Bailleur social" },
  { code: "caue", label: "CAUE" },
  { code: "agence_architecture", label: "Agence d'architecture" },
  { code: "agence_paysagiste", label: "Agence paysagiste" },
  { code: "amenageur", label: "Aménageur" },
  { code: "societe_arboriculture", label: "Société d'arboriculture" },
  { code: "agence_conception_lumiere", label: "Agence conception lumière" },
  { code: "syndic_copropriete", label: "Syndic de copropriété" },
  { code: "agence_communication", label: "Agence de communication" },
  { code: "collectif", label: "Collectif" },
  { code: "pole_universitaire", label: "Pôle universitaire" },
  { code: "laboratoire_recherche", label: "Laboratoire de recherche" },
  { code: "institut", label: "Institut" },
  { code: "syndicat_mixte", label: "Syndicat mixte" },
  { code: "association", label: "Association" },
  { code: "federation", label: "Fédération" },
  { code: "collectivite", label: "Collectivité" },
  { code: "entreprise_privee", label: "Entreprise privée" },
  { code: "agence_urbanisme", label: "Agence d'urbanisme" },
  { code: "etablissement_public", label: "Établissement public" },
  { code: "pole_innovation", label: "Pôle d'innovation" },
] as const;

export const getAnnuaireContactTypeLabel = (code: AnnuaireContactTypeMap["code"], isSousType?: boolean) => {
  const map = isSousType ? contactsSousTypeMap : contactsTypeMap;
  const contactType = map.find((item) => item.code === code);
  return contactType?.label;
};

export const strapiContactToAnnuaireContact = (
  strapiContact: StrapiAnnuaireContact,
  retourExperience: RetourExperienceWithContacts,
): AnnuaireContact => {
  return {
    type: "rex",
    uniqueId: `rex-${retourExperience.documentId}-${strapiContact.id}`,
    id: { rexId: retourExperience.documentId, contactId: strapiContact.id },
    label: strapiContact.label,
    email: strapiContact.email,
    telephone: strapiContact.telephone,
    siteInternet: strapiContact.site_internet,
    sousTypeContact: strapiContact.sous_type_de_contact,
    typeContact: strapiContact.type_de_contact,
    rex: {
      nom: retourExperience.titre,
      cout:
        retourExperience.cout_euro != null && retourExperience.cout_euro >= 0
          ? `${formatNumberWithSpaces(retourExperience.cout_euro)} €`
          : "Non communiqué",
      slug: retourExperience.slug,
      region: getRegionLabelFromCode(retourExperience.region?.code),
    },
  };
};

export const userProjetToAnnuaireContact = (userProjet: UserProjetWithUserInfos): AnnuaireContact => ({
  type: "in-progress",
  uniqueId: `in-progress-${userProjet?.id}`,
  userProjetId: userProjet?.id,
  typeContact: "collectivite",
  email: userProjet?.user?.email,
  poste: userProjet?.user?.poste,
  nomCollectivite: userProjet?.user?.nom_etablissement,
  label: userProjet.user ? prettyUserName(userProjet.user) : "",
});

export const userProjetToAnnuaireContactWithProjet = (userProjet: UserProjetWithPublicInfos): AnnuaireContact => ({
  type: "in-progress",
  uniqueId: `in-progress-${userProjet?.id}`,
  userProjetId: userProjet?.id,
  typeContact: "collectivite",
  email: userProjet?.user?.email,
  poste: userProjet?.user?.poste,
  nomCollectivite: userProjet?.user?.nom_etablissement,
  label: userProjet.user ? prettyUserName(userProjet.user) : "",
  projet: {
    nom: userProjet.projet.nom,
    typeEspace: selectEspaceLabelByCode(userProjet.projet.type_espace),
    region: getRegionLabelForProjet(userProjet.projet),
  },
});
