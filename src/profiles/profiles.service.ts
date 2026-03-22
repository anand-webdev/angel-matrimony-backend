import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { join } from 'path';
import * as fs from 'fs';
import { PrismaService } from '../prisma/prisma.service';
import { UpsertProfileDto } from './dto/upsert-profile.dto';

const PROFILE_INCLUDES = {
  religion: true,
  denomination: true,
  motherTongue: true,
  knownLanguages: { include: { language: true } },
  caste: true,
  country: true,
  state: true,
  city: true,
  nakshatra: true,
  rasi: true,
};

@Injectable()
export class ProfilesService {
  constructor(private readonly prisma: PrismaService) {}

  async upsert(userId: string, dto: UpsertProfileDto) {
    const { knownLanguageIds, ...data } = dto;

    return this.prisma.profile.upsert({
      where: { userId },
      create: {
        userId,
        ...data,
        knownLanguages: knownLanguageIds
          ? { create: knownLanguageIds.map((id) => ({ languageId: id })) }
          : undefined,
      },
      update: {
        ...data,
        knownLanguages: knownLanguageIds
          ? {
              deleteMany: {},
              create: knownLanguageIds.map((id) => ({ languageId: id })),
            }
          : undefined,
      },
      include: PROFILE_INCLUDES,
    });
  }

  async findByUserId(userId: string) {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
      include: PROFILE_INCLUDES,
    });
    if (!profile) throw new NotFoundException('Profile not found');
    return profile;
  }

  findAll() {
    return this.prisma.profile.findMany({
      include: {
        user: { select: { name: true, email: true } },
        ...PROFILE_INCLUDES,
      },
    });
  }

  async search(page: number, limit: number) {
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.profile.findMany({
        where: { firstName: { not: null } },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          user: { select: { name: true, email: true } },
          ...PROFILE_INCLUDES,
        },
      }),
      this.prisma.profile.count({
        where: { firstName: { not: null } },
      }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // ─── Photo management ────────────────────────────────────────────────────────

  async addPhoto(userId: string, filename: string) {
    const profile = await this.findByUserId(userId);

    if (profile.photos.length >= 4) {
      const filePath = join(process.cwd(), 'uploads', filename);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      throw new BadRequestException('Maximum 4 photos allowed per profile.');
    }

    const photoPath = `/uploads/${filename}`;
    const photos = [...profile.photos, photoPath];
    // First upload automatically becomes the primary photo
    const primaryPhoto = profile.primaryPhoto ?? photoPath;

    return this.prisma.profile.update({
      where: { userId },
      data: { photos, primaryPhoto },
    });
  }

  async deletePhoto(userId: string, filename: string) {
    const profile = await this.findByUserId(userId);
    const photoPath = `/uploads/${filename}`;

    if (!profile.photos.includes(photoPath)) {
      throw new NotFoundException('Photo not found in this profile.');
    }

    const photos = profile.photos.filter((p) => p !== photoPath);
    // If the deleted photo was primary, promote the next one (or null)
    const primaryPhoto =
      profile.primaryPhoto === photoPath ? (photos[0] ?? null) : profile.primaryPhoto;

    const filePath = join(process.cwd(), 'uploads', filename);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    return this.prisma.profile.update({
      where: { userId },
      data: { photos, primaryPhoto },
    });
  }

  async setPrimaryPhoto(userId: string, photoPath: string) {
    const profile = await this.findByUserId(userId);

    if (!profile.photos.includes(photoPath)) {
      throw new BadRequestException('Photo not found in this profile.');
    }

    return this.prisma.profile.update({
      where: { userId },
      data: { primaryPhoto: photoPath },
    });
  }
}
