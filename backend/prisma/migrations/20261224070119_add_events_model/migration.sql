-- CreateEnum
CREATE TYPE "EventCategory" AS ENUM ('FESTIVAL', 'KIRTAN', 'YOUTH', 'SATSANG', 'OTHER');

-- CreateTable
CREATE TABLE "Event" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "titleNp" TEXT,
    "description" TEXT NOT NULL,
    "descriptionNp" TEXT,
    "category" "EventCategory" NOT NULL DEFAULT 'FESTIVAL',
    "eventDate" TIMESTAMP(3) NOT NULL,
    "startTime" TEXT,
    "venue" TEXT NOT NULL,
    "bannerUrl" TEXT,
    "publicId" TEXT,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Event_pkey" PRIMARY KEY ("id")
);
