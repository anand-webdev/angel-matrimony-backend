import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePreferenceDto, UpdatePreferenceDto } from './dto/preference.dto';

@Injectable()
export class PreferencesService {
  constructor(private readonly prisma: PrismaService) {}

  private async getProfileId(userId: string): Promise<string> {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
      select: { id: true },
    });
    if (!profile) throw new NotFoundException('Profile not found. Create a profile first.');
    return profile.id;
  }

  async create(userId: string, dto: CreatePreferenceDto) {
    const profileId = await this.getProfileId(userId);

    const existing = await this.prisma.db.preference.findUnique({
      where: { profileId },
    });
    if (existing) throw new ConflictException('Preference already exists. Use update instead.');

    return this.prisma.db.preference.create({
      data: { profileId, ...dto },
    });
  }

  async findByUser(userId: string) {
    const profileId = await this.getProfileId(userId);
    const preference = await this.prisma.db.preference.findUnique({
      where: { profileId },
    });
    if (!preference) throw new NotFoundException('No preference found.');
    return preference;
  }

  async update(userId: string, dto: UpdatePreferenceDto) {
    const profileId = await this.getProfileId(userId);
    const existing = await this.prisma.db.preference.findUnique({
      where: { profileId },
    });
    if (!existing) throw new NotFoundException('No preference found. Create one first.');

    return this.prisma.db.preference.update({
      where: { profileId },
      data: { ...dto },
    });
  }

  async remove(userId: string) {
    const profileId = await this.getProfileId(userId);
    const existing = await this.prisma.db.preference.findUnique({
      where: { profileId },
    });
    if (!existing) throw new NotFoundException('No preference found.');

    return this.prisma.db.preference.delete({ where: { profileId } });
  }
}
