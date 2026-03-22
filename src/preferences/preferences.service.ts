import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePreferenceDto, UpdatePreferenceDto } from './dto/preference.dto';

const PREFERENCE_INCLUDES = {
  religions: true,
  denominations: true,
  languages: true,
  castes: true,
  nakshatras: true,
  rasis: true,
  countries: true,
  states: true,
  cities: true,
};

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

  private extractIds(dto: CreatePreferenceDto | UpdatePreferenceDto) {
    const {
      religionIds, denominationIds, languageIds, casteIds,
      nakshatraIds, rasiIds, countryIds, stateIds, cityIds,
      ...scalarData
    } = dto;
    return {
      scalarData,
      ids: { religionIds, denominationIds, languageIds, casteIds, nakshatraIds, rasiIds, countryIds, stateIds, cityIds },
    };
  }

  /** For create: use `connect` to link existing lookup rows */
  private buildConnect(ids: ReturnType<typeof this.extractIds>['ids']) {
    return {
      religions: ids.religionIds?.length ? { connect: ids.religionIds.map(id => ({ id })) } : undefined,
      denominations: ids.denominationIds?.length ? { connect: ids.denominationIds.map(id => ({ id })) } : undefined,
      languages: ids.languageIds?.length ? { connect: ids.languageIds.map(id => ({ id })) } : undefined,
      castes: ids.casteIds?.length ? { connect: ids.casteIds.map(id => ({ id })) } : undefined,
      nakshatras: ids.nakshatraIds?.length ? { connect: ids.nakshatraIds.map(id => ({ id })) } : undefined,
      rasis: ids.rasiIds?.length ? { connect: ids.rasiIds.map(id => ({ id })) } : undefined,
      countries: ids.countryIds?.length ? { connect: ids.countryIds.map(id => ({ id })) } : undefined,
      states: ids.stateIds?.length ? { connect: ids.stateIds.map(id => ({ id })) } : undefined,
      cities: ids.cityIds?.length ? { connect: ids.cityIds.map(id => ({ id })) } : undefined,
    };
  }

  /** For update: use `set` to replace the entire relation set */
  private buildSet(ids: ReturnType<typeof this.extractIds>['ids']) {
    return {
      religions: ids.religionIds !== undefined ? { set: (ids.religionIds || []).map(id => ({ id })) } : undefined,
      denominations: ids.denominationIds !== undefined ? { set: (ids.denominationIds || []).map(id => ({ id })) } : undefined,
      languages: ids.languageIds !== undefined ? { set: (ids.languageIds || []).map(id => ({ id })) } : undefined,
      castes: ids.casteIds !== undefined ? { set: (ids.casteIds || []).map(id => ({ id })) } : undefined,
      nakshatras: ids.nakshatraIds !== undefined ? { set: (ids.nakshatraIds || []).map(id => ({ id })) } : undefined,
      rasis: ids.rasiIds !== undefined ? { set: (ids.rasiIds || []).map(id => ({ id })) } : undefined,
      countries: ids.countryIds !== undefined ? { set: (ids.countryIds || []).map(id => ({ id })) } : undefined,
      states: ids.stateIds !== undefined ? { set: (ids.stateIds || []).map(id => ({ id })) } : undefined,
      cities: ids.cityIds !== undefined ? { set: (ids.cityIds || []).map(id => ({ id })) } : undefined,
    };
  }

  async create(userId: string, dto: CreatePreferenceDto) {
    const profileId = await this.getProfileId(userId);

    const existing = await this.prisma.db.preference.findUnique({
      where: { profileId },
    });
    if (existing) throw new ConflictException('Preference already exists. Use update instead.');

    const { scalarData, ids } = this.extractIds(dto);

    return this.prisma.db.preference.create({
      data: {
        profileId,
        ...scalarData,
        ...this.buildConnect(ids),
      },
      include: PREFERENCE_INCLUDES,
    });
  }

  async findByUser(userId: string) {
    const profileId = await this.getProfileId(userId);
    const preference = await this.prisma.db.preference.findUnique({
      where: { profileId },
      include: PREFERENCE_INCLUDES,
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

    const { scalarData, ids } = this.extractIds(dto);

    return this.prisma.db.preference.update({
      where: { profileId },
      data: {
        ...scalarData,
        ...this.buildSet(ids),
      },
      include: PREFERENCE_INCLUDES,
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
