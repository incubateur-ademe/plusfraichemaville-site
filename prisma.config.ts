import { existsSync } from "node:fs";
import { defineConfig } from "prisma/config";

// Prisma 7 ne charge plus le fichier .env automatiquement.
if (existsSync(".env")) {
  process.loadEnvFile(".env");
}

/**
 * Le schéma des tables est défini dans schema.prisma, mais Prisma Migrate a toujours besoin du paramètre "schema" :
 * - la table _prisma_migrations se trouve dans le schéma pfmv. Sans ce paramètre, elle serait cherchée dans "public"
 *   et Prisma considérerait qu'aucune migration n'a été appliquée ;
 * - le SQL des anciennes migrations ne précise pas le schéma des tables.
 * On l'impose donc ici, pour ne pas avoir à le spécifier dans DATABASE_URL.
 */
const getMigrationUrl = (databaseUrl?: string) => {
  // Pas de base de données nécessaire pour "prisma generate" (CI par exemple)
  if (!databaseUrl) {
    return undefined;
  }
  const url = new URL(databaseUrl);
  url.searchParams.set("schema", "pfmv");
  return url.toString();
};

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: { url: getMigrationUrl(process.env.DATABASE_URL) },
});
