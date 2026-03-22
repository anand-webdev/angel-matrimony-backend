import { IsArray, IsEnum, IsInt, IsOptional, IsString, Min, Max } from 'class-validator';
import {
  Gender,
  MaritalStatus,
  Diet,
  DrinkingHabit,
  SmokingHabit,
  EmploymentType,
} from '../../generated/prisma/client';

export class CreatePreferenceDto {
  // ─── Scalar Preferences ────────────────────────────────────────────
  @IsEnum(Gender)
  @IsOptional()
  preferredGender?: Gender;

  @IsInt()
  @Min(18)
  minAge: number;

  @IsInt()
  @Max(80)
  maxAge: number;

  @IsInt()
  @IsOptional()
  minHeight?: number;

  @IsInt()
  @IsOptional()
  maxHeight?: number;

  @IsString()
  @IsOptional()
  physicalStatus?: string;

  @IsString()
  @IsOptional()
  annualIncome?: string;

  @IsString()
  @IsOptional()
  education?: string;

  @IsString()
  @IsOptional()
  occupation?: string;

  // ─── Enum Array Preferences ────────────────────────────────────────
  @IsArray()
  @IsEnum(MaritalStatus, { each: true })
  @IsOptional()
  maritalStatuses?: MaritalStatus[];

  @IsArray()
  @IsEnum(Diet, { each: true })
  @IsOptional()
  eatingHabits?: Diet[];

  @IsArray()
  @IsEnum(DrinkingHabit, { each: true })
  @IsOptional()
  drinkingHabits?: DrinkingHabit[];

  @IsArray()
  @IsEnum(SmokingHabit, { each: true })
  @IsOptional()
  smokingHabits?: SmokingHabit[];

  @IsArray()
  @IsEnum(EmploymentType, { each: true })
  @IsOptional()
  employmentTypes?: EmploymentType[];

  // ─── Lookup-based Preferences (ID arrays) ──────────────────────────
  @IsArray()
  @IsInt({ each: true })
  @IsOptional()
  religionIds?: number[];

  @IsArray()
  @IsInt({ each: true })
  @IsOptional()
  denominationIds?: number[];

  @IsArray()
  @IsInt({ each: true })
  @IsOptional()
  languageIds?: number[];

  @IsArray()
  @IsInt({ each: true })
  @IsOptional()
  casteIds?: number[];

  @IsArray()
  @IsInt({ each: true })
  @IsOptional()
  nakshatraIds?: number[];

  @IsArray()
  @IsInt({ each: true })
  @IsOptional()
  rasiIds?: number[];

  @IsArray()
  @IsInt({ each: true })
  @IsOptional()
  countryIds?: number[];

  @IsArray()
  @IsInt({ each: true })
  @IsOptional()
  stateIds?: number[];

  @IsArray()
  @IsInt({ each: true })
  @IsOptional()
  cityIds?: number[];
}

export class UpdatePreferenceDto extends CreatePreferenceDto {}
