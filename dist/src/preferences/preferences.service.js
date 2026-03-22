"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PreferencesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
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
let PreferencesService = class PreferencesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getProfileId(userId) {
        const profile = await this.prisma.profile.findUnique({
            where: { userId },
            select: { id: true },
        });
        if (!profile)
            throw new common_1.NotFoundException('Profile not found. Create a profile first.');
        return profile.id;
    }
    extractIds(dto) {
        const { religionIds, denominationIds, languageIds, casteIds, nakshatraIds, rasiIds, countryIds, stateIds, cityIds, ...scalarData } = dto;
        return {
            scalarData,
            ids: { religionIds, denominationIds, languageIds, casteIds, nakshatraIds, rasiIds, countryIds, stateIds, cityIds },
        };
    }
    buildConnect(ids) {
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
    buildSet(ids) {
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
    async create(userId, dto) {
        const profileId = await this.getProfileId(userId);
        const existing = await this.prisma.db.preference.findUnique({
            where: { profileId },
        });
        if (existing)
            throw new common_1.ConflictException('Preference already exists. Use update instead.');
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
    async findByUser(userId) {
        const profileId = await this.getProfileId(userId);
        const preference = await this.prisma.db.preference.findUnique({
            where: { profileId },
            include: PREFERENCE_INCLUDES,
        });
        if (!preference)
            throw new common_1.NotFoundException('No preference found.');
        return preference;
    }
    async update(userId, dto) {
        const profileId = await this.getProfileId(userId);
        const existing = await this.prisma.db.preference.findUnique({
            where: { profileId },
        });
        if (!existing)
            throw new common_1.NotFoundException('No preference found. Create one first.');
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
    async remove(userId) {
        const profileId = await this.getProfileId(userId);
        const existing = await this.prisma.db.preference.findUnique({
            where: { profileId },
        });
        if (!existing)
            throw new common_1.NotFoundException('No preference found.');
        return this.prisma.db.preference.delete({ where: { profileId } });
    }
};
exports.PreferencesService = PreferencesService;
exports.PreferencesService = PreferencesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PreferencesService);
//# sourceMappingURL=preferences.service.js.map