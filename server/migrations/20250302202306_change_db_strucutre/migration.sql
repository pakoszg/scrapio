/*
  Warnings:

  - You are about to drop the column `details` on the `listings` table. All the data in the column will be lost.
  - You are about to drop the column `listingId` on the `product_scorings` table. All the data in the column will be lost.
  - You are about to drop the column `scoring_conditions` on the `product_scorings` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[listing_id]` on the table `product_scorings` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `listing_id` to the `product_scorings` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "product_scorings" DROP CONSTRAINT "product_scorings_listingId_fkey";

-- DropIndex
DROP INDEX "product_scorings_listingId_key";

-- AlterTable
ALTER TABLE "listings" DROP COLUMN "details",
ADD COLUMN     "product_details" JSONB;

-- AlterTable
ALTER TABLE "product_scorings" DROP COLUMN "listingId",
DROP COLUMN "scoring_conditions",
ADD COLUMN     "listing_id" UUID NOT NULL,
ADD COLUMN     "scoring_params" JSONB;

-- CreateIndex
CREATE UNIQUE INDEX "product_scorings_listing_id_key" ON "product_scorings"("listing_id");

-- AddForeignKey
ALTER TABLE "product_scorings" ADD CONSTRAINT "product_scorings_listing_id_fkey" FOREIGN KEY ("listing_id") REFERENCES "listings"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
