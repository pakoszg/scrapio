/*
  Warnings:

  - The primary key for the `listing_descriptions` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `listings` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `product_scorings` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `users` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - Changed the type of `id` on the `listing_descriptions` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `listingId` on the `listing_descriptions` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `id` on the `listings` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `id` on the `product_scorings` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `listingId` on the `product_scorings` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `id` on the `users` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- DropForeignKey
ALTER TABLE "listing_descriptions" DROP CONSTRAINT "listing_descriptions_listingId_fkey";

-- DropForeignKey
ALTER TABLE "product_scorings" DROP CONSTRAINT "product_scorings_listingId_fkey";

-- AlterTable
ALTER TABLE "listing_descriptions" DROP CONSTRAINT "listing_descriptions_pkey",
ADD COLUMN     "location" TEXT,
DROP COLUMN "id",
ADD COLUMN     "id" UUID NOT NULL,
DROP COLUMN "listingId",
ADD COLUMN     "listingId" UUID NOT NULL,
ADD CONSTRAINT "listing_descriptions_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "listings" DROP CONSTRAINT "listings_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" UUID NOT NULL,
ADD CONSTRAINT "listings_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "product_scorings" DROP CONSTRAINT "product_scorings_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" UUID NOT NULL,
DROP COLUMN "listingId",
ADD COLUMN     "listingId" UUID NOT NULL,
ADD CONSTRAINT "product_scorings_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "users" DROP CONSTRAINT "users_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" UUID NOT NULL,
ADD CONSTRAINT "users_pkey" PRIMARY KEY ("id");

-- CreateIndex
CREATE UNIQUE INDEX "listing_descriptions_listingId_key" ON "listing_descriptions"("listingId");

-- CreateIndex
CREATE UNIQUE INDEX "product_scorings_listingId_key" ON "product_scorings"("listingId");

-- AddForeignKey
ALTER TABLE "listing_descriptions" ADD CONSTRAINT "listing_descriptions_listingId_fkey" FOREIGN KEY ("listingId") REFERENCES "listings"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product_scorings" ADD CONSTRAINT "product_scorings_listingId_fkey" FOREIGN KEY ("listingId") REFERENCES "listings"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
