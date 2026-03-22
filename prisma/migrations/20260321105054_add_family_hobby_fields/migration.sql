-- AlterTable
ALTER TABLE "Profile" ADD COLUMN     "aboutFamily" TEXT,
ADD COLUMN     "ancestralOrigin" TEXT,
ADD COLUMN     "communityPreference" TEXT,
ADD COLUMN     "familyLocation" TEXT,
ADD COLUMN     "favouriteCuisine" TEXT,
ADD COLUMN     "favouriteMovies" TEXT,
ADD COLUMN     "favouriteMusic" TEXT,
ADD COLUMN     "favouriteReads" TEXT,
ADD COLUMN     "favouriteSports" TEXT,
ADD COLUMN     "hobbies" TEXT,
ADD COLUMN     "interests" TEXT,
ADD COLUMN     "knownLanguages" "Language"[],
ADD COLUMN     "zodiacSign" TEXT;
