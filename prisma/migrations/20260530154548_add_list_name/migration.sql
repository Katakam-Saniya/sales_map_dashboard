/*
  Warnings:

  - You are about to drop the column `lat` on the `Business` table. All the data in the column will be lost.
  - You are about to drop the column `lng` on the `Business` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Business" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "address" TEXT,
    "rating" REAL,
    "status" TEXT NOT NULL DEFAULT 'Not Visited',
    "notes" TEXT,
    "listName" TEXT NOT NULL DEFAULT 'Imported',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Business" ("address", "createdAt", "id", "name", "notes", "rating", "status") SELECT "address", "createdAt", "id", "name", "notes", "rating", "status" FROM "Business";
DROP TABLE "Business";
ALTER TABLE "new_Business" RENAME TO "Business";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
