-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('MALE', 'FEMALE');

-- CreateEnum
CREATE TYPE "Religion" AS ENUM ('HINDU', 'CHRISTIAN');

-- CreateEnum
CREATE TYPE "ChristianDenomination" AS ENUM ('BORN_AGAIN', 'BRETHREN', 'CHURCH_OF_SOUTH_INDIA', 'EVANGELIST', 'JACOBITE', 'KNANAYA', 'KNANAYA_CATHOLIC', 'KNANAYA_JACOBITE', 'LATIN_CATHOLIC', 'MALANKARA', 'MARTHOMA', 'PENTECOST', 'ROMAN_CATHOLIC', 'SYRIAN_CATHOLIC', 'SYRIAN_JACOBITE', 'SYRIAN_ORTHODOX', 'SYRO_MALABAR', 'CHURCH_OF_NORTH_INDIA', 'ONLY_JESUS', 'UNSPECIFIED', 'DO_NOT_WISH_TO_SPECIFY', 'OTHERS');

-- CreateEnum
CREATE TYPE "Language" AS ENUM ('ASSAMESE', 'BENGALI', 'BODO', 'DOGRI', 'GUJARATI', 'HINDI', 'KANNADA', 'KASHMIRI', 'KONKANI', 'MAITHILI', 'MALAYALAM', 'MANIPURI', 'MARATHI', 'NEPALI', 'ODIA', 'PUNJABI', 'SANSKRIT', 'SANTALI', 'SINDHI', 'TAMIL', 'TELUGU', 'URDU', 'AWADHI', 'BHOJPURI', 'CHHATTISGARHI', 'HARYANVI', 'RAJASTHANI', 'TULU', 'KODAVA', 'BADAGA', 'BEARY', 'LAMBADI', 'SOURASHTRA', 'BHILI', 'GONDI', 'KURUKH', 'MUNDARI', 'KHASI', 'MIZO', 'IRULA', 'TODA', 'KOTA', 'OTHERS');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Profile" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "age" INTEGER,
    "gender" "Gender",
    "religion" "Religion",
    "denomination" "ChristianDenomination",
    "caste" TEXT,
    "motherTongue" "Language",
    "education" TEXT,
    "occupation" TEXT,
    "annualIncome" TEXT,
    "city" TEXT,
    "state" TEXT,
    "country" TEXT NOT NULL DEFAULT 'India',
    "bio" TEXT,
    "photoUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Profile_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Profile_userId_key" ON "Profile"("userId");

-- AddForeignKey
ALTER TABLE "Profile" ADD CONSTRAINT "Profile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
