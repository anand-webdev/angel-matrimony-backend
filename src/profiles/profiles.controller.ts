import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  Request,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ProfilesService } from './profiles.service';
import { UpsertProfileDto } from './dto/upsert-profile.dto';
import { SetPrimaryPhotoDto } from './dto/set-primary-photo.dto';

const photoUploadOptions = {
  storage: diskStorage({
    destination: join(process.cwd(), 'uploads'),
    filename: (_req, file, cb) => {
      const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}${extname(file.originalname)}`;
      cb(null, unique);
    },
  }),
  fileFilter: (_req: any, file: Express.Multer.File, cb: any) => {
    if (!file.mimetype.match(/^image\/(jpeg|jpg|png|webp)$/)) {
      return cb(new BadRequestException('Only JPG, PNG, and WebP images are allowed.'), false);
    }
    cb(null, true);
  },
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
};

@UseGuards(JwtAuthGuard)
@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Put('me')
  upsertMyProfile(@Request() req: any, @Body() dto: UpsertProfileDto) {
    return this.profilesService.upsert(req.user.id, dto);
  }

  @Get('me')
  getMyProfile(@Request() req: any) {
    return this.profilesService.findByUserId(req.user.id);
  }

  @Get()
  findAll() {
    return this.profilesService.findAll();
  }

  @Get('search')
  search(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const p = Math.max(1, parseInt(page ?? '1', 10) || 1);
    const l = Math.min(50, Math.max(1, parseInt(limit ?? '12', 10) || 12));
    return this.profilesService.search(p, l);
  }

  @Get(':userId')
  findOne(@Param('userId') userId: string) {
    return this.profilesService.findByUserId(userId);
  }

  // ─── Photo endpoints ─────────────────────────────────────────────────────────

  @Post('me/photos')
  @UseInterceptors(FileInterceptor('photo', photoUploadOptions))
  uploadPhoto(
    @Request() req: any,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) throw new BadRequestException('No image file provided.');
    return this.profilesService.addPhoto(req.user.id, file.filename);
  }

  @Delete('me/photos/:filename')
  deletePhoto(@Request() req: any, @Param('filename') filename: string) {
    return this.profilesService.deletePhoto(req.user.id, filename);
  }

  @Put('me/primary-photo')
  setPrimaryPhoto(@Request() req: any, @Body() dto: SetPrimaryPhotoDto) {
    return this.profilesService.setPrimaryPhoto(req.user.id, dto.photoPath);
  }
}
