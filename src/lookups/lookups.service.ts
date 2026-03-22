import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LookupsService {
  constructor(private readonly prisma: PrismaService) {}

  async getAll() {
    const [
      religions, denominations, languages, castes,
      countries, states, cities, nakshatras, rasis,
    ] = await Promise.all([
      this.prisma.db.religion.findMany({ orderBy: { name: 'asc' } }),
      this.prisma.db.denomination.findMany({ orderBy: { name: 'asc' } }),
      this.prisma.db.language.findMany({ orderBy: { name: 'asc' } }),
      this.prisma.db.caste.findMany({ orderBy: { name: 'asc' } }),
      this.prisma.db.country.findMany({ orderBy: { name: 'asc' } }),
      this.prisma.db.state.findMany({ orderBy: { name: 'asc' } }),
      this.prisma.db.city.findMany({ orderBy: { name: 'asc' } }),
      this.prisma.db.nakshatra.findMany({ orderBy: { id: 'asc' } }),
      this.prisma.db.rasi.findMany({ orderBy: { id: 'asc' } }),
    ]);

    return {
      religions, denominations, languages, castes,
      countries, states, cities, nakshatras, rasis,
    };
  }

  getCastes(religionId?: number) {
    return this.prisma.db.caste.findMany({
      where: religionId ? { religionId } : undefined,
      orderBy: { name: 'asc' },
    });
  }

  getStates(countryId?: number) {
    return this.prisma.db.state.findMany({
      where: countryId ? { countryId } : undefined,
      orderBy: { name: 'asc' },
    });
  }

  getCities(stateId?: number) {
    return this.prisma.db.city.findMany({
      where: stateId ? { stateId } : undefined,
      orderBy: { name: 'asc' },
    });
  }

  getDenominations(religionId?: number) {
    return this.prisma.db.denomination.findMany({
      where: religionId ? { religionId } : undefined,
      orderBy: { name: 'asc' },
    });
  }
}
