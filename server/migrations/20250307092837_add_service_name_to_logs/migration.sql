/*
  Warnings:

  - You are about to drop the column `stack` on the `logs` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "logs" DROP COLUMN "stack",
ADD COLUMN     "service_name" TEXT;
