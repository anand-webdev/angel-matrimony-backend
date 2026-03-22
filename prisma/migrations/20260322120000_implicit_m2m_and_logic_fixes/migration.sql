-- DropForeignKey
ALTER TABLE "PreferenceCaste" DROP CONSTRAINT "PreferenceCaste_casteId_fkey";

-- DropForeignKey
ALTER TABLE "PreferenceCaste" DROP CONSTRAINT "PreferenceCaste_preferenceId_fkey";

-- DropForeignKey
ALTER TABLE "PreferenceCity" DROP CONSTRAINT "PreferenceCity_cityId_fkey";

-- DropForeignKey
ALTER TABLE "PreferenceCity" DROP CONSTRAINT "PreferenceCity_preferenceId_fkey";

-- DropForeignKey
ALTER TABLE "PreferenceCountry" DROP CONSTRAINT "PreferenceCountry_countryId_fkey";

-- DropForeignKey
ALTER TABLE "PreferenceCountry" DROP CONSTRAINT "PreferenceCountry_preferenceId_fkey";

-- DropForeignKey
ALTER TABLE "PreferenceDenomination" DROP CONSTRAINT "PreferenceDenomination_denominationId_fkey";

-- DropForeignKey
ALTER TABLE "PreferenceDenomination" DROP CONSTRAINT "PreferenceDenomination_preferenceId_fkey";

-- DropForeignKey
ALTER TABLE "PreferenceLanguage" DROP CONSTRAINT "PreferenceLanguage_languageId_fkey";

-- DropForeignKey
ALTER TABLE "PreferenceLanguage" DROP CONSTRAINT "PreferenceLanguage_preferenceId_fkey";

-- DropForeignKey
ALTER TABLE "PreferenceNakshatra" DROP CONSTRAINT "PreferenceNakshatra_nakshatraId_fkey";

-- DropForeignKey
ALTER TABLE "PreferenceNakshatra" DROP CONSTRAINT "PreferenceNakshatra_preferenceId_fkey";

-- DropForeignKey
ALTER TABLE "PreferenceRasi" DROP CONSTRAINT "PreferenceRasi_preferenceId_fkey";

-- DropForeignKey
ALTER TABLE "PreferenceRasi" DROP CONSTRAINT "PreferenceRasi_rasiId_fkey";

-- DropForeignKey
ALTER TABLE "PreferenceReligion" DROP CONSTRAINT "PreferenceReligion_preferenceId_fkey";

-- DropForeignKey
ALTER TABLE "PreferenceReligion" DROP CONSTRAINT "PreferenceReligion_religionId_fkey";

-- DropForeignKey
ALTER TABLE "PreferenceState" DROP CONSTRAINT "PreferenceState_preferenceId_fkey";

-- DropForeignKey
ALTER TABLE "PreferenceState" DROP CONSTRAINT "PreferenceState_stateId_fkey";

-- DropForeignKey
ALTER TABLE "PreferenceSubCaste" DROP CONSTRAINT "PreferenceSubCaste_preferenceId_fkey";

-- DropForeignKey
ALTER TABLE "PreferenceSubCaste" DROP CONSTRAINT "PreferenceSubCaste_subCasteId_fkey";

-- DropIndex
DROP INDEX "Profile_gender_age_idx";

-- AlterTable
ALTER TABLE "Preference" ADD COLUMN     "preferredGender" "Gender",
DROP COLUMN "maxHeight",
ADD COLUMN     "maxHeight" INTEGER,
DROP COLUMN "minHeight",
ADD COLUMN     "minHeight" INTEGER;

-- AlterTable
ALTER TABLE "Profile" DROP COLUMN "age",
DROP COLUMN "height",
ADD COLUMN     "height" INTEGER;

-- DropTable
DROP TABLE "PreferenceCaste";

-- DropTable
DROP TABLE "PreferenceCity";

-- DropTable
DROP TABLE "PreferenceCountry";

-- DropTable
DROP TABLE "PreferenceDenomination";

-- DropTable
DROP TABLE "PreferenceLanguage";

-- DropTable
DROP TABLE "PreferenceNakshatra";

-- DropTable
DROP TABLE "PreferenceRasi";

-- DropTable
DROP TABLE "PreferenceReligion";

-- DropTable
DROP TABLE "PreferenceState";

-- DropTable
DROP TABLE "PreferenceSubCaste";

-- CreateTable
CREATE TABLE "_DenominationToPreference" (
    "A" INTEGER NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_DenominationToPreference_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_LanguageToPreference" (
    "A" INTEGER NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_LanguageToPreference_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_CasteToPreference" (
    "A" INTEGER NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_CasteToPreference_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_CountryToPreference" (
    "A" INTEGER NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_CountryToPreference_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_CityToPreference" (
    "A" INTEGER NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_CityToPreference_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_NakshatraToPreference" (
    "A" INTEGER NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_NakshatraToPreference_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_PreferenceToReligion" (
    "A" TEXT NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_PreferenceToReligion_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_PreferenceToSubCaste" (
    "A" TEXT NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_PreferenceToSubCaste_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_PreferenceToRasi" (
    "A" TEXT NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_PreferenceToRasi_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_PreferenceToState" (
    "A" TEXT NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_PreferenceToState_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_DenominationToPreference_B_index" ON "_DenominationToPreference"("B");

-- CreateIndex
CREATE INDEX "_LanguageToPreference_B_index" ON "_LanguageToPreference"("B");

-- CreateIndex
CREATE INDEX "_CasteToPreference_B_index" ON "_CasteToPreference"("B");

-- CreateIndex
CREATE INDEX "_CountryToPreference_B_index" ON "_CountryToPreference"("B");

-- CreateIndex
CREATE INDEX "_CityToPreference_B_index" ON "_CityToPreference"("B");

-- CreateIndex
CREATE INDEX "_NakshatraToPreference_B_index" ON "_NakshatraToPreference"("B");

-- CreateIndex
CREATE INDEX "_PreferenceToReligion_B_index" ON "_PreferenceToReligion"("B");

-- CreateIndex
CREATE INDEX "_PreferenceToSubCaste_B_index" ON "_PreferenceToSubCaste"("B");

-- CreateIndex
CREATE INDEX "_PreferenceToRasi_B_index" ON "_PreferenceToRasi"("B");

-- CreateIndex
CREATE INDEX "_PreferenceToState_B_index" ON "_PreferenceToState"("B");

-- CreateIndex
CREATE INDEX "Profile_gender_idx" ON "Profile"("gender");

-- AddForeignKey
ALTER TABLE "_DenominationToPreference" ADD CONSTRAINT "_DenominationToPreference_A_fkey" FOREIGN KEY ("A") REFERENCES "Denomination"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_DenominationToPreference" ADD CONSTRAINT "_DenominationToPreference_B_fkey" FOREIGN KEY ("B") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_LanguageToPreference" ADD CONSTRAINT "_LanguageToPreference_A_fkey" FOREIGN KEY ("A") REFERENCES "Language"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_LanguageToPreference" ADD CONSTRAINT "_LanguageToPreference_B_fkey" FOREIGN KEY ("B") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CasteToPreference" ADD CONSTRAINT "_CasteToPreference_A_fkey" FOREIGN KEY ("A") REFERENCES "Caste"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CasteToPreference" ADD CONSTRAINT "_CasteToPreference_B_fkey" FOREIGN KEY ("B") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CountryToPreference" ADD CONSTRAINT "_CountryToPreference_A_fkey" FOREIGN KEY ("A") REFERENCES "Country"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CountryToPreference" ADD CONSTRAINT "_CountryToPreference_B_fkey" FOREIGN KEY ("B") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CityToPreference" ADD CONSTRAINT "_CityToPreference_A_fkey" FOREIGN KEY ("A") REFERENCES "City"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CityToPreference" ADD CONSTRAINT "_CityToPreference_B_fkey" FOREIGN KEY ("B") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_NakshatraToPreference" ADD CONSTRAINT "_NakshatraToPreference_A_fkey" FOREIGN KEY ("A") REFERENCES "Nakshatra"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_NakshatraToPreference" ADD CONSTRAINT "_NakshatraToPreference_B_fkey" FOREIGN KEY ("B") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PreferenceToReligion" ADD CONSTRAINT "_PreferenceToReligion_A_fkey" FOREIGN KEY ("A") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PreferenceToReligion" ADD CONSTRAINT "_PreferenceToReligion_B_fkey" FOREIGN KEY ("B") REFERENCES "Religion"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PreferenceToSubCaste" ADD CONSTRAINT "_PreferenceToSubCaste_A_fkey" FOREIGN KEY ("A") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PreferenceToSubCaste" ADD CONSTRAINT "_PreferenceToSubCaste_B_fkey" FOREIGN KEY ("B") REFERENCES "SubCaste"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PreferenceToRasi" ADD CONSTRAINT "_PreferenceToRasi_A_fkey" FOREIGN KEY ("A") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PreferenceToRasi" ADD CONSTRAINT "_PreferenceToRasi_B_fkey" FOREIGN KEY ("B") REFERENCES "Rasi"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PreferenceToState" ADD CONSTRAINT "_PreferenceToState_A_fkey" FOREIGN KEY ("A") REFERENCES "Preference"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PreferenceToState" ADD CONSTRAINT "_PreferenceToState_B_fkey" FOREIGN KEY ("B") REFERENCES "State"("id") ON DELETE CASCADE ON UPDATE CASCADE;

