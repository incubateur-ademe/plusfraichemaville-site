import { prismaClient } from "@/src/lib/prisma/prismaClient";

export const getCommuneSirensForEpci = async (sirenEpci: string): Promise<string[]> => {
  const communes = await prismaClient.referentiel_commune.findMany({
    where: {
      epci: {
        siren: sirenEpci,
      },
    },
    select: {
      siren: true,
    },
  });

  return communes.map((commune) => commune.siren);
};

export const getCommuneByInsee = async (insee: string) => {
  return prismaClient.referentiel_commune.findUnique({
    where: {
      insee,
    },
  });
};
