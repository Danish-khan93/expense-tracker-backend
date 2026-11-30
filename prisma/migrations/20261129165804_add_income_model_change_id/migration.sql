/*
  Warnings:

  - You are about to drop the column `incomeCategoryId` on the `income` table. All the data in the column will be lost.
  - Added the required column `categoryId` to the `income` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "income" DROP CONSTRAINT "income_incomeCategoryId_fkey";

-- AlterTable
ALTER TABLE "income" DROP COLUMN "incomeCategoryId",
ADD COLUMN     "categoryId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "income" ADD CONSTRAINT "income_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
