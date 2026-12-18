import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/src/generated/prisma/client";

// Par défaut, le driver pg attend indéfiniment une connexion. Ce délai couvre à la fois l'attente d'une connexion
// disponible dans le pool et l'établissement d'une nouvelle connexion.
const CONNECTION_TIMEOUT_MS = 10_000;

const createPrismaClient = () =>
  new PrismaClient({
    adapter: new PrismaPg({
      connectionString: process.env.DATABASE_URL,
      connectionTimeoutMillis: CONNECTION_TIMEOUT_MS,
    }),
  });

// Next.js peut charger ce module plusieurs fois dans un même processus (hot reload en dev, mais aussi bundles distincts
// en production). On partage donc toujours l'instance, pour n'avoir qu'un seul pool de connexions par processus.
const globalForPrisma = global as unknown as {
  prismaClient: PrismaClient | undefined;
};

export const prismaClient = (globalForPrisma.prismaClient ??= createPrismaClient());
