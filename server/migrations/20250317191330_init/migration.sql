/*
  Warnings:

  - You are about to drop the `listings` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `product_scorings` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "product_scorings" DROP CONSTRAINT "product_scorings_listing_id_fkey";

-- DropTable
DROP TABLE "listings";

-- DropTable
DROP TABLE "product_scorings";

-- CreateTable
CREATE TABLE "scraped_products" (
    "id" UUID NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted" BOOLEAN NOT NULL DEFAULT false,
    "posted_at" TIMESTAMP(3),
    "url" TEXT NOT NULL,
    "product_type" TEXT NOT NULL,
    "price" INTEGER,
    "description" TEXT,
    "title" TEXT,
    "location" TEXT,

    CONSTRAINT "scraped_products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "product_specs" (
    "id" UUID NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted" BOOLEAN NOT NULL DEFAULT false,
    "specs" JSONB,
    "scraped_product_id" UUID NOT NULL,

    CONSTRAINT "product_specs_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "product_specs" ADD CONSTRAINT "product_specs_scraped_product_id_fkey" FOREIGN KEY ("scraped_product_id") REFERENCES "scraped_products"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
