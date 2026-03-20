import { IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { Gender, Religion, ChristianDenomination, Language } from '../../generated/prisma/client';

export class UpsertProfileDto {
  @IsInt()
  @IsOptional()
  age?: number;

  @IsEnum(Gender)
  @IsOptional()
  gender?: Gender;

  @IsEnum(Religion)
  @IsOptional()
  religion?: Religion;

  @IsEnum(ChristianDenomination)
  @IsOptional()
  denomination?: ChristianDenomination;

  @IsString()
  @IsOptional()
  caste?: string;

  @IsEnum(Language)
  @IsOptional()
  motherTongue?: Language;

  @IsString()
  @IsOptional()
  education?: string;

  @IsString()
  @IsOptional()
  occupation?: string;

  @IsString()
  @IsOptional()
  annualIncome?: string;

  @IsString()
  @IsOptional()
  city?: string;

  @IsString()
  @IsOptional()
  state?: string;

  @IsString()
  @IsOptional()
  country?: string;

  @IsString()
  @IsOptional()
  bio?: string;
}
