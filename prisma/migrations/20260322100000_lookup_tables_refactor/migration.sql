-- AlterTable
ALTER TABLE "Preference" DROP COLUMN "caste",
DROP COLUMN "division",
DROP COLUMN "employedIn",
DROP COLUMN "maritalStatus",
DROP COLUMN "motherTongue",
DROP COLUMN "preferredCity",
DROP COLUMN "preferredCountry",
DROP COLUMN "preferredState",
DROP COLUMN "religion",
DROP COLUMN "star",
ADD COLUMN     "employmentTypes" "EmploymentType"[],
ADD COLUMN     "maritalStatuses" "MaritalStatus"[],
DROP COLUMN "drinkingHabits",
ADD COLUMN     "drinkingHabits" "DrinkingHabit"[],
DROP COLUMN "eatingHabits",
ADD COLUMN     "eatingHabits" "Diet"[],
DROP COLUMN "smokingHabits",
ADD COLUMN     "smokingHabits" "SmokingHabit"[];

-- AlterTable
ALTER TABLE "Profile" DROP COLUMN "caste",
DROP COLUMN "city",
DROP COLUMN "country",
DROP COLUMN "denomination",
DROP COLUMN "knownLanguages",
DROP COLUMN "motherTongue",
DROP COLUMN "nakshatra",
DROP COLUMN "rasi",
DROP COLUMN "religion",
DROP COLUMN "state",
DROP COLUMN "subCaste",
DROP COLUMN "zodiacSign",
ADD COLUMN     "casteId" INTEGER,
ADD COLUMN     "cityId" INTEGER,
ADD COLUMN     "countryId" INTEGER,
ADD COLUMN     "denominationId" INTEGER,
ADD COLUMN     "motherTongueId" INTEGER,
ADD COLUMN     "nakshatraId" INTEGER,
ADD COLUMN     "rasiId" INTEGER,
ADD COLUMN     "religionId" INTEGER,
ADD COLUMN     "stateId" INTEGER,
ADD COLUMN     "subCasteId" INTEGER;

-- DropEnum
DROP TYPE "ChristianDenomination";

-- DropEnum
DROP TYPE "Language";

-- DropEnum
DROP TYPE "Religion";

-- CreateTable
CREATE TABLE "Religion" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,

    CONSTRAINT "Religion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Denomination" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "religionId" INTEGER NOT NULL,

    CONSTRAINT "Denomination_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Language" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,

    CONSTRAINT "Language_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Caste" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "religionId" INTEGER NOT NULL,

    CONSTRAINT "Caste_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SubCaste" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "casteId" INTEGER NOT NULL,

    CONSTRAINT "SubCaste_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Country" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "code" TEXT NOT NULL,

    CONSTRAINT "Country_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "State" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "countryId" INTEGER NOT NULL,

    CONSTRAINT "State_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "City" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "stateId" INTEGER NOT NULL,

    CONSTRAINT "City_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Nakshatra" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,

    CONSTRAINT "Nakshatra_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Rasi" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,

    CONSTRAINT "Rasi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProfileLanguage" (
    "profileId" TEXT NOT NULL,
    "languageId" INTEGER NOT NULL,

    CONSTRAINT "ProfileLanguage_pkey" PRIMARY KEY ("profileId","languageId")
);

-- CreateTable
CREATE TABLE "PreferenceReligion" (
    "preferenceId" TEXT NOT NULL,
    "religionId" INTEGER NOT NULL,

    CONSTRAINT "PreferenceReligion_pkey" PRIMARY KEY ("preferenceId","religionId")
);

-- CreateTable
CREATE TABLE "PreferenceDenomination" (
    "preferenceId" TEXT NOT NULL,
    "denominationId" INTEGER NOT NULL,

    CONSTRAINT "PreferenceDenomination_pkey" PRIMARY KEY ("preferenceId","denominationId")
);

-- CreateTable
CREATE TABLE "PreferenceLanguage" (
    "preferenceId" TEXT NOT NULL,
    "languageId" INTEGER NOT NULL,

    CONSTRAINT "PreferenceLanguage_pkey" PRIMARY KEY ("preferenceId","languageId")
);

-- CreateTable
CREATE TABLE "PreferenceCaste" (
    "preferenceId" TEXT NOT NULL,
    "casteId" INTEGER NOT NULL,

    CONSTRAINT "PreferenceCaste_pkey" PRIMARY KEY ("preferenceId","casteId")
);

-- CreateTable
CREATE TABLE "PreferenceSubCaste" (
    "preferenceId" TEXT NOT NULL,
    "subCasteId" INTEGER NOT NULL,

    CONSTRAINT "PreferenceSubCaste_pkey" PRIMARY KEY ("preferenceId","subCasteId")
);

-- CreateTable
CREATE TABLE "PreferenceNakshatra" (
    "preferenceId" TEXT NOT NULL,
    "nakshatraId" INTEGER NOT NULL,

    CONSTRAINT "PreferenceNakshatra_pkey" PRIMARY KEY ("preferenceId","nakshatraId")
);

-- CreateTable
CREATE TABLE "PreferenceRasi" (
    "preferenceId" TEXT NOT NULL,
    "rasiId" INTEGER NOT NULL,

    CONSTRAINT "PreferenceRasi_pkey" PRIMARY KEY ("preferenceId","rasiId")
);

-- CreateTable
CREATE TABLE "PreferenceCountry" (
    "preferenceId" TEXT NOT NULL,
    "countryId" INTEGER NOT NULL,

    CONSTRAINT "PreferenceCountry_pkey" PRIMARY KEY ("preferenceId","countryId")
);

-- CreateTable
CREATE TABLE "PreferenceState" (
    "preferenceId" TEXT NOT NULL,
    "stateId" INTEGER NOT NULL,

    CONSTRAINT "PreferenceState_pkey" PRIMARY KEY ("preferenceId","stateId")
);

-- CreateTable
CREATE TABLE "PreferenceCity" (
    "preferenceId" TEXT NOT NULL,
    "cityId" INTEGER NOT NULL,

    CONSTRAINT "PreferenceCity_pkey" PRIMARY KEY ("preferenceId","cityId")
);

-- CreateIndex
CREATE UNIQUE INDEX "Religion_name_key" ON "Religion"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Religion_slug_key" ON "Religion"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Denomination_name_key" ON "Denomination"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Denomination_slug_key" ON "Denomination"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Language_name_key" ON "Language"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Language_slug_key" ON "Language"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Caste_slug_key" ON "Caste"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Caste_name_religionId_key" ON "Caste"("name", "religionId");

-- CreateIndex
CREATE UNIQUE INDEX "SubCaste_slug_key" ON "SubCaste"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "SubCaste_name_casteId_key" ON "SubCaste"("name", "casteId");

-- CreateIndex
CREATE UNIQUE INDEX "Country_name_key" ON "Country"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Country_slug_key" ON "Country"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Country_code_key" ON "Country"("code");

-- CreateIndex
CREATE UNIQUE INDEX "State_slug_key" ON "State"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "State_name_countryId_key" ON "State"("name", "countryId");

-- CreateIndex
CREATE UNIQUE INDEX "City_slug_key" ON "City"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "City_name_stateId_key" ON "City"("name", "stateId");

-- CreateIndex
CREATE UNIQUE INDEX "Nakshatra_name_key" ON "Nakshatra"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Nakshatra_slug_key" ON "Nakshatra"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Rasi_name_key" ON "Rasi"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Rasi_slug_key" ON "Rasi"("slug");

-- CreateIndex
CREATE INDEX "Profile_religionId_idx" ON "Profile"("religionId");

-- CreateIndex
CREATE INDEX "Profile_casteId_idx" ON "Profile"("casteId");

-- CreateIndex
CREATE INDEX "Profile_motherTongueId_idx" ON "Profile"("motherTongueId");

-- CreateIndex
CREATE INDEX "Profile_countryId_stateId_cityId_idx" ON "Profile"("countryId", "stateId", "cityId");

-- CreateIndex
CREATE INDEX "Profile_gender_age_idx" ON "Profile"("gender", "age");

-- AddForeignKey
ALTER TABLE "Denomination" ADD CONSTRAINT "Denomination_religionId_fkey" FOREIGN KEY ("religionId") REFERENCES "Religion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Caste" ADD CONSTRAINT "Caste_religionId_fkey" FOREIGN KEY ("religionId") REFERENCES "Religion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SubCaste" ADD CONSTRAINT "SubCaste_casteId_fkey" FOREIGN KEY ("casteId") REFERENCES "Caste"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "State" ADD CONSTRAINT "State_countryId_fkey" FOREIGN KEY ("countryId") REFERENCES "Country"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "City" ADD CONSTRAINT "City_stateId_fkey" FOREIGN KEY ("stateId") REFERENCES "State"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Profile" ADD CONSTRAINT "Profile_religionId_fkey" FOREIGN KEY ("religionId") REFERENCES "Religion"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Profile" ADD CONSTRAINT "Profile_casteId_fkey" FOREIGN KEY ("casteId") REFERENCES "Caste"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Profile" ADD CONSTRAINT "Profile_subCasteId_fkey" FOREIGN KEY ("subCasteId") REFERENCES "SubCaste"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Profile" ADD CONSTRAINT "Profile_denominationId_fkey" FOREIGN KEY ("denominationId") REFERENCES "Denomination"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Profile" ADD CONSTRAINT "Profile_motherTongueId_fkey" FOREIGN KEY ("motherTongueId") REFERENCES "Language"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Profile" ADD CONSTRAINT "Profile_rasiId_fkey" FOREIGN KEY ("rasiId") REFERENCES "Rasi"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Profile" ADD CONSTRAINT "Profile_nakshatraId_fkey" FOREIGN KEY ("nakshatraId") REFERENCES "Nakshatra"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Profile" ADD CONSTRAINT "Profile_countryId_fkey" FOREIGN KEY ("countryId") REFERENCES "Country"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Profile" ADD CONSTRAINT "Profile_stateId_fkey" FOREIGN KEY ("stateId") REFERENCES "State"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Profile" ADD CONSTRAINT "Profile_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProfileLanguage" ADD CONSTRAINT "ProfileLanguage_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "Profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProfileLanguage" ADD CONSTRAINT "ProfileLanguage_languageId_fkey" FOREIGN KEY ("languageId") REFERENCES "Language"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceReligion" ADD CONSTRAINT "PreferenceReligion_preferenceId_fkey" FOREIGN KEY ("preferenceId") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceReligion" ADD CONSTRAINT "PreferenceReligion_religionId_fkey" FOREIGN KEY ("religionId") REFERENCES "Religion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceDenomination" ADD CONSTRAINT "PreferenceDenomination_preferenceId_fkey" FOREIGN KEY ("preferenceId") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceDenomination" ADD CONSTRAINT "PreferenceDenomination_denominationId_fkey" FOREIGN KEY ("denominationId") REFERENCES "Denomination"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceLanguage" ADD CONSTRAINT "PreferenceLanguage_preferenceId_fkey" FOREIGN KEY ("preferenceId") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceLanguage" ADD CONSTRAINT "PreferenceLanguage_languageId_fkey" FOREIGN KEY ("languageId") REFERENCES "Language"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceCaste" ADD CONSTRAINT "PreferenceCaste_preferenceId_fkey" FOREIGN KEY ("preferenceId") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceCaste" ADD CONSTRAINT "PreferenceCaste_casteId_fkey" FOREIGN KEY ("casteId") REFERENCES "Caste"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceSubCaste" ADD CONSTRAINT "PreferenceSubCaste_preferenceId_fkey" FOREIGN KEY ("preferenceId") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceSubCaste" ADD CONSTRAINT "PreferenceSubCaste_subCasteId_fkey" FOREIGN KEY ("subCasteId") REFERENCES "SubCaste"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceNakshatra" ADD CONSTRAINT "PreferenceNakshatra_preferenceId_fkey" FOREIGN KEY ("preferenceId") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceNakshatra" ADD CONSTRAINT "PreferenceNakshatra_nakshatraId_fkey" FOREIGN KEY ("nakshatraId") REFERENCES "Nakshatra"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceRasi" ADD CONSTRAINT "PreferenceRasi_preferenceId_fkey" FOREIGN KEY ("preferenceId") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceRasi" ADD CONSTRAINT "PreferenceRasi_rasiId_fkey" FOREIGN KEY ("rasiId") REFERENCES "Rasi"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceCountry" ADD CONSTRAINT "PreferenceCountry_preferenceId_fkey" FOREIGN KEY ("preferenceId") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceCountry" ADD CONSTRAINT "PreferenceCountry_countryId_fkey" FOREIGN KEY ("countryId") REFERENCES "Country"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceState" ADD CONSTRAINT "PreferenceState_preferenceId_fkey" FOREIGN KEY ("preferenceId") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceState" ADD CONSTRAINT "PreferenceState_stateId_fkey" FOREIGN KEY ("stateId") REFERENCES "State"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceCity" ADD CONSTRAINT "PreferenceCity_preferenceId_fkey" FOREIGN KEY ("preferenceId") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferenceCity" ADD CONSTRAINT "PreferenceCity_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

