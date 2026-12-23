-- DropForeignKey
ALTER TABLE "conversation" DROP CONSTRAINT "conversation_userId_fkey";

-- AlterTable
ALTER TABLE "projet" DROP COLUMN "budget",
DROP COLUMN "date_echeance",
DROP COLUMN "niveau_maturite";

-- DropTable
DROP TABLE "conversation";
