-- Renommage (et non suppression / création) afin de conserver les données.
-- Les contraintes et les index sont aussi renommés pour respecter les noms attendus par Prisma.

-- RenameTable
ALTER TABLE "epci" RENAME TO "referentiel_epci";
ALTER TABLE "commune" RENAME TO "referentiel_commune";

-- RenameConstraint
ALTER TABLE "referentiel_epci" RENAME CONSTRAINT "epci_pkey" TO "referentiel_epci_pkey";
ALTER TABLE "referentiel_commune" RENAME CONSTRAINT "commune_pkey" TO "referentiel_commune_pkey";
ALTER TABLE "referentiel_commune" RENAME CONSTRAINT "commune_epci_id_fkey" TO "referentiel_commune_epci_id_fkey";

-- RenameIndex
ALTER INDEX "epci_siren_key" RENAME TO "referentiel_epci_siren_key";
ALTER INDEX "epci_code_departement_idx" RENAME TO "referentiel_epci_code_departement_idx";
ALTER INDEX "epci_nom_idx" RENAME TO "referentiel_epci_nom_idx";
ALTER INDEX "epci_siren_idx" RENAME TO "referentiel_epci_siren_idx";
ALTER INDEX "commune_insee_key" RENAME TO "referentiel_commune_insee_key";
ALTER INDEX "commune_siren_key" RENAME TO "referentiel_commune_siren_key";
ALTER INDEX "commune_epci_id_idx" RENAME TO "referentiel_commune_epci_id_idx";
ALTER INDEX "commune_nom_idx" RENAME TO "referentiel_commune_nom_idx";
ALTER INDEX "commune_insee_idx" RENAME TO "referentiel_commune_insee_idx";
ALTER INDEX "commune_siren_idx" RENAME TO "referentiel_commune_siren_idx";
