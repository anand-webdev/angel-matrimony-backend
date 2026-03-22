-- CreateEnum
CREATE TYPE "MaritalStatus" AS ENUM ('NEVER_MARRIED', 'DIVORCED', 'WIDOWED', 'AWAITING_DIVORCE');

-- CreateEnum
CREATE TYPE "ProfileCreatedFor" AS ENUM ('SELF', 'SON', 'DAUGHTER', 'SIBLING', 'FRIEND');

-- CreateEnum
CREATE TYPE "BodyType" AS ENUM ('SLIM', 'AVERAGE', 'ATHLETIC', 'HEAVY');

-- CreateEnum
CREATE TYPE "Complexion" AS ENUM ('VERY_FAIR', 'FAIR', 'WHEATISH', 'DARK');

-- CreateEnum
CREATE TYPE "Diet" AS ENUM ('VEGETARIAN', 'NON_VEGETARIAN', 'EGGETARIAN');

-- CreateEnum
CREATE TYPE "SmokingHabit" AS ENUM ('YES', 'NO', 'OCCASIONALLY');

-- CreateEnum
CREATE TYPE "DrinkingHabit" AS ENUM ('YES', 'NO', 'OCCASIONALLY');

-- CreateEnum
CREATE TYPE "FamilyType" AS ENUM ('JOINT', 'NUCLEAR');

-- CreateEnum
CREATE TYPE "FamilyStatus" AS ENUM ('MIDDLE_CLASS', 'UPPER_MIDDLE_CLASS', 'RICH');

-- CreateEnum
CREATE TYPE "FamilyValues" AS ENUM ('TRADITIONAL', 'MODERATE', 'LIBERAL');

-- CreateEnum
CREATE TYPE "EmploymentType" AS ENUM ('PRIVATE', 'GOVERNMENT', 'BUSINESS', 'SELF_EMPLOYED', 'NOT_WORKING');

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "Religion" ADD VALUE 'MUSLIM';
ALTER TYPE "Religion" ADD VALUE 'SIKH';
ALTER TYPE "Religion" ADD VALUE 'BUDDHIST';
ALTER TYPE "Religion" ADD VALUE 'JAIN';
ALTER TYPE "Religion" ADD VALUE 'PARSI';
ALTER TYPE "Religion" ADD VALUE 'JEWISH';
ALTER TYPE "Religion" ADD VALUE 'OTHER';

-- AlterTable
ALTER TABLE "Profile" ADD COLUMN     "bloodGroup" TEXT,
ADD COLUMN     "bodyType" "BodyType",
ADD COLUMN     "chevvaiDosham" BOOLEAN,
ADD COLUMN     "childrenLivingWithYou" BOOLEAN,
ADD COLUMN     "citizenship" TEXT,
ADD COLUMN     "collegeUniversity" TEXT,
ADD COLUMN     "communityName" TEXT,
ADD COLUMN     "companyName" TEXT,
ADD COLUMN     "complexion" "Complexion",
ADD COLUMN     "currentAddress" TEXT,
ADD COLUMN     "dasaBhukti" TEXT,
ADD COLUMN     "dateOfBirth" TIMESTAMP(3),
ADD COLUMN     "degree" TEXT,
ADD COLUMN     "diet" "Diet",
ADD COLUMN     "drinking" "DrinkingHabit",
ADD COLUMN     "employmentType" "EmploymentType",
ADD COLUMN     "familyBackground" TEXT,
ADD COLUMN     "familyStatus" "FamilyStatus",
ADD COLUMN     "familyType" "FamilyType",
ADD COLUMN     "familyValues" "FamilyValues",
ADD COLUMN     "fatherName" TEXT,
ADD COLUMN     "fatherOccupation" TEXT,
ADD COLUMN     "fieldOfStudy" TEXT,
ADD COLUMN     "firstName" TEXT,
ADD COLUMN     "fitnessLevel" TEXT,
ADD COLUMN     "gothram" TEXT,
ADD COLUMN     "height" TEXT,
ADD COLUMN     "hobbiesAndInterests" TEXT,
ADD COLUMN     "horoscopeChart" TEXT,
ADD COLUMN     "industry" TEXT,
ADD COLUMN     "jobTitle" TEXT,
ADD COLUMN     "lagna" TEXT,
ADD COLUMN     "lastName" TEXT,
ADD COLUMN     "maritalStatus" "MaritalStatus",
ADD COLUMN     "marriedSiblings" INTEGER,
ADD COLUMN     "motherName" TEXT,
ADD COLUMN     "motherOccupation" TEXT,
ADD COLUMN     "nakshatra" TEXT,
ADD COLUMN     "nativePlace" TEXT,
ADD COLUMN     "numberOfBrothers" INTEGER,
ADD COLUMN     "numberOfChildren" INTEGER,
ADD COLUMN     "numberOfSisters" INTEGER,
ADD COLUMN     "physicalDisability" BOOLEAN,
ADD COLUMN     "physicalDisabilityDetails" TEXT,
ADD COLUMN     "placeOfBirth" TEXT,
ADD COLUMN     "profileCreatedFor" "ProfileCreatedFor",
ADD COLUMN     "rasi" TEXT,
ADD COLUMN     "residencyStatus" TEXT,
ADD COLUMN     "sect" TEXT,
ADD COLUMN     "smoking" "SmokingHabit",
ADD COLUMN     "starCompatibility" TEXT,
ADD COLUMN     "subCaste" TEXT,
ADD COLUMN     "timeOfBirth" TEXT,
ADD COLUMN     "weight" TEXT,
ADD COLUMN     "workLocation" TEXT;
