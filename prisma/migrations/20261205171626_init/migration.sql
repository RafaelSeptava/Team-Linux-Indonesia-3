-- CreateTable
CREATE TABLE "Member" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "gender" TEXT NOT NULL,
    "basis" TEXT NOT NULL,
    "distro" TEXT NOT NULL,
    "pengalaman" TEXT NOT NULL,
    "keterampilan" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Member_pkey" PRIMARY KEY ("id")
);
