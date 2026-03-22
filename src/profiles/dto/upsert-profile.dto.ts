import { IsArray, IsBoolean, IsDateString, IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import {
  Gender,
  MaritalStatus,
  ProfileCreatedFor,
  BodyType,
  Complexion,
  Diet,
  SmokingHabit,
  DrinkingHabit,
  FamilyType,
  FamilyStatus,
  FamilyValues,
  EmploymentType,
} from '../../generated/prisma/client';

export class UpsertProfileDto {
  // ─── A. Basic Information ──────────────────────────────────────────
  @IsEnum(ProfileCreatedFor)
  @IsOptional()
  profileCreatedFor?: ProfileCreatedFor;

  @IsString()
  @IsOptional()
  firstName?: string;

  @IsString()
  @IsOptional()
  lastName?: string;

  @IsEnum(Gender)
  @IsOptional()
  gender?: Gender;

  @IsDateString()
  @IsOptional()
  dateOfBirth?: string;

  @IsEnum(MaritalStatus)
  @IsOptional()
  maritalStatus?: MaritalStatus;

  @IsInt()
  @IsOptional()
  numberOfChildren?: number;

  @IsBoolean()
  @IsOptional()
  childrenLivingWithYou?: boolean;

  // ─── B. Religion & Community ───────────────────────────────────────
  @IsInt()
  @IsOptional()
  religionId?: number;

  @IsInt()
  @IsOptional()
  casteId?: number;

  @IsString()
  @IsOptional()
  communityName?: string;

  @IsString()
  @IsOptional()
  gothram?: string;

  @IsInt()
  @IsOptional()
  denominationId?: number;

  @IsString()
  @IsOptional()
  sect?: string;

  @IsInt()
  @IsOptional()
  motherTongueId?: number;

  @IsArray()
  @IsInt({ each: true })
  @IsOptional()
  knownLanguageIds?: number[];

  @IsString()
  @IsOptional()
  communityPreference?: string;

  // ─── C. Horoscope / Astrology ──────────────────────────────────────
  @IsString()
  @IsOptional()
  timeOfBirth?: string;

  @IsString()
  @IsOptional()
  placeOfBirth?: string;

  @IsInt()
  @IsOptional()
  rasiId?: number;

  @IsInt()
  @IsOptional()
  nakshatraId?: number;

  @IsString()
  @IsOptional()
  lagna?: string;

  @IsString()
  @IsOptional()
  dasaBhukti?: string;

  @IsBoolean()
  @IsOptional()
  chevvaiDosham?: boolean;

  @IsString()
  @IsOptional()
  starCompatibility?: string;

  // ─── D. Education & Career ─────────────────────────────────────────
  @IsString()
  @IsOptional()
  education?: string;

  @IsString()
  @IsOptional()
  degree?: string;

  @IsString()
  @IsOptional()
  fieldOfStudy?: string;

  @IsString()
  @IsOptional()
  collegeUniversity?: string;

  @IsString()
  @IsOptional()
  occupation?: string;

  @IsString()
  @IsOptional()
  jobTitle?: string;

  @IsString()
  @IsOptional()
  companyName?: string;

  @IsString()
  @IsOptional()
  industry?: string;

  @IsEnum(EmploymentType)
  @IsOptional()
  employmentType?: EmploymentType;

  @IsString()
  @IsOptional()
  annualIncome?: string;

  @IsString()
  @IsOptional()
  workLocation?: string;

  // ─── E. Family Details ─────────────────────────────────────────────
  @IsEnum(FamilyType)
  @IsOptional()
  familyType?: FamilyType;

  @IsEnum(FamilyStatus)
  @IsOptional()
  familyStatus?: FamilyStatus;

  @IsEnum(FamilyValues)
  @IsOptional()
  familyValues?: FamilyValues;

  @IsString()
  @IsOptional()
  fatherName?: string;

  @IsString()
  @IsOptional()
  fatherOccupation?: string;

  @IsString()
  @IsOptional()
  motherName?: string;

  @IsString()
  @IsOptional()
  motherOccupation?: string;

  @IsInt()
  @IsOptional()
  numberOfBrothers?: number;

  @IsInt()
  @IsOptional()
  numberOfSisters?: number;

  @IsInt()
  @IsOptional()
  marriedSiblings?: number;

  @IsString()
  @IsOptional()
  nativePlace?: string;

  @IsString()
  @IsOptional()
  familyBackground?: string;

  @IsString()
  @IsOptional()
  familyLocation?: string;

  @IsString()
  @IsOptional()
  aboutFamily?: string;

  @IsString()
  @IsOptional()
  ancestralOrigin?: string;

  // ─── F. Physical Attributes ────────────────────────────────────────
  @IsInt()
  @IsOptional()
  height?: number;

  @IsString()
  @IsOptional()
  weight?: string;

  @IsEnum(BodyType)
  @IsOptional()
  bodyType?: BodyType;

  @IsEnum(Complexion)
  @IsOptional()
  complexion?: Complexion;

  @IsString()
  @IsOptional()
  bloodGroup?: string;

  @IsBoolean()
  @IsOptional()
  physicalDisability?: boolean;

  @IsString()
  @IsOptional()
  physicalDisabilityDetails?: string;

  // ─── G. Lifestyle & Habits ─────────────────────────────────────────
  @IsEnum(Diet)
  @IsOptional()
  diet?: Diet;

  @IsEnum(SmokingHabit)
  @IsOptional()
  smoking?: SmokingHabit;

  @IsEnum(DrinkingHabit)
  @IsOptional()
  drinking?: DrinkingHabit;

  @IsString()
  @IsOptional()
  fitnessLevel?: string;

  @IsString()
  @IsOptional()
  hobbiesAndInterests?: string;

  // ─── I. Hobbies & Interests ────────────────────────────────────────
  @IsString()
  @IsOptional()
  hobbies?: string;

  @IsString()
  @IsOptional()
  interests?: string;

  @IsString()
  @IsOptional()
  favouriteMusic?: string;

  @IsString()
  @IsOptional()
  favouriteSports?: string;

  @IsString()
  @IsOptional()
  favouriteReads?: string;

  @IsString()
  @IsOptional()
  favouriteMovies?: string;

  @IsString()
  @IsOptional()
  favouriteCuisine?: string;

  // ─── H. Location Details ───────────────────────────────────────────
  @IsInt()
  @IsOptional()
  countryId?: number;

  @IsInt()
  @IsOptional()
  stateId?: number;

  @IsInt()
  @IsOptional()
  cityId?: number;

  @IsString()
  @IsOptional()
  currentAddress?: string;

  @IsString()
  @IsOptional()
  citizenship?: string;

  @IsString()
  @IsOptional()
  residencyStatus?: string;

  // ─── Profile Meta ──────────────────────────────────────────────────
  @IsString()
  @IsOptional()
  bio?: string;
}
