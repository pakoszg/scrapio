/*
  Warnings:

  - You are about to drop the `listing_descriptions` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "listing_descriptions" DROP CONSTRAINT "listing_descriptions_listingId_fkey";

-- AlterTable
ALTER TABLE "listings" ADD COLUMN     "description" TEXT,
ADD COLUMN     "details" JSONB,
ADD COLUMN     "location" TEXT,
ADD COLUMN     "posted_at" TIMESTAMP(3),
ADD COLUMN     "price" INTEGER;

-- DropTable
DROP TABLE "listing_descriptions";
