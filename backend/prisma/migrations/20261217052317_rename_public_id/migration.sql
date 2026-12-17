/*
  Warnings:

  - You are about to drop the column `publicid` on the `DailyDarshan` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "DailyDarshan" DROP COLUMN "publicid",
ADD COLUMN     "publicId" TEXT;
