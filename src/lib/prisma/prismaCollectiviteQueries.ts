import { prismaClient } from "@/src/lib/prisma/prismaClient";
import { AddressCommune } from "@/src/lib/adresseApi/types";
import { Prisma, referentiel_commune } from "@/src/generated/prisma/client";
import { generateRandomId } from "@/src/helpers/common";

export const getOrCreateCollectivite = async (data: AddressCommune, creatorUserId: string) => {
  return prismaClient.collectivite.upsert({
    where: {
      code_insee: data.codeInsee,
    },
    create: {
      nom: data.nomCommune,
      code_postal: data.codePostal,
      code_insee: data.codeInsee,
      ban_id: data.banId,
      adresse_all_infos: data.banInfo as Prisma.JsonObject,
      latitude: data.lat,
      longitude: data.long,
      created_by: creatorUserId,
      id: generateRandomId(),
    },
    update: {},
  });
};

export const createCollectiviteByName = async (collectiviteName: string, creatorUserId: string) => {
  return prismaClient.collectivite.create({
    data: {
      id: generateRandomId(),
      nom: collectiviteName,
      created_by: creatorUserId,
    },
  });
};

export const createCollectiviteFromCommune = async (commune: referentiel_commune, creatorUserId: string) => {
  return prismaClient.collectivite.create({
    data: {
      id: generateRandomId(),
      nom: commune.nom,
      code_insee: commune.insee,
      created_by: creatorUserId,
    },
  });
};

export const updateCollectiviteWithBanInfo = async (collectiviteId: number, data: AddressCommune) => {
  return prismaClient.collectivite.update({
    where: {
      id: collectiviteId,
    },
    data: {
      code_postal: data.codePostal,
      ban_id: data.banId,
      adresse_all_infos: data.banInfo as Prisma.JsonObject,
      latitude: data.lat,
      longitude: data.long,
    },
  });
};

export const getCollectiviteByCodeInsee = async (codeInsee: string) => {
  return prismaClient.collectivite.findUnique({
    where: {
      code_insee: codeInsee,
    },
  });
};

export const updateCollectiviteAidesTerritoireId = async (
  collectiviteId: number,
  aidesTerritoiresPerimeterId: string,
) => {
  return prismaClient.collectivite.update({
    where: {
      id: collectiviteId,
    },
    data: {
      aides_territoires_perimeter_id: aidesTerritoiresPerimeterId,
    },
  });
};

export const getCollectiviteById = async (idCollectivite: number) => {
  return prismaClient.collectivite.findUnique({
    where: {
      id: idCollectivite,
    },
  });
};
