import { IsInt, IsOptional, IsString, Min, Max } from 'class-validator';

export class CreatePreferenceDto {
  @IsInt()
  @Min(18)
  minAge: number;

  @IsInt()
  @Max(80)
  maxAge: number;

  @IsString()
  @IsOptional()
  preferredCity?: string;

  @IsString()
  @IsOptional()
  preferredState?: string;

  @IsString()
  @IsOptional()
  preferredCountry?: string;

  @IsString()
  @IsOptional()
  religion?: string;

  @IsString()
  @IsOptional()
  subCaste?: string;

  @IsString()
  @IsOptional()
  education?: string;

  @IsString()
  @IsOptional()
  profession?: string;
}

export class UpdatePreferenceDto extends CreatePreferenceDto {}
