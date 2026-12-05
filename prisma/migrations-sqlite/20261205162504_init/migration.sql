-- CreateTable
CREATE TABLE "Member" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nama" TEXT NOT NULL,
    "gender" TEXT NOT NULL,
    "basis" TEXT NOT NULL,
    "distro" TEXT NOT NULL,
    "pengalaman" TEXT NOT NULL,
    "keterampilan" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);