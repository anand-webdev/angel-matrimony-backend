-- DropForeignKey
ALTER TABLE "Profile" DROP CONSTRAINT "Profile_subCasteId_fkey";

-- DropForeignKey
ALTER TABLE "SubCaste" DROP CONSTRAINT "SubCaste_casteId_fkey";

-- DropForeignKey
ALTER TABLE "_PreferenceToSubCaste" DROP CONSTRAINT "_PreferenceToSubCaste_A_fkey";

-- DropForeignKey
ALTER TABLE "_PreferenceToSubCaste" DROP CONSTRAINT "_PreferenceToSubCaste_B_fkey";

-- AlterTable
ALTER TABLE "Profile" DROP COLUMN "subCasteId";

-- DropTable
DROP TABLE "SubCaste";

-- DropTable
DROP TABLE "_PreferenceToSubCaste";

