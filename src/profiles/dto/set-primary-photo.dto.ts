import { IsString } from 'class-validator';

export class SetPrimaryPhotoDto {
  @IsString()
  photoPath: string;
}
