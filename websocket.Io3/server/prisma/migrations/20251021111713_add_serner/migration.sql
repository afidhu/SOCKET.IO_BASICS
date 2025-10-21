/*
  Warnings:

  - Added the required column `group` to the `Chats` table without a default value. This is not possible if the table is not empty.
  - Added the required column `socketId` to the `Chats` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Chats" ADD COLUMN     "group" TEXT NOT NULL,
ADD COLUMN     "socketId" TEXT NOT NULL;
