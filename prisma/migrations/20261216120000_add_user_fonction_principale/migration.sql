-- AlterTable
-- Les utilisateurs existants reçoivent une chaîne vide afin de ne pas être redirigés vers leur profil.
-- Les nouveaux utilisateurs auront NULL et devront renseigner ce champ.
ALTER TABLE "User" ADD COLUMN     "fonction_principale" TEXT DEFAULT '';
ALTER TABLE "User" ALTER COLUMN "fonction_principale" DROP DEFAULT;
