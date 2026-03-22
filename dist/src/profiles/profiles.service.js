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
exports.ProfilesService = void 0;
const common_1 = require("@nestjs/common");
const path_1 = require("path");
const fs = require("fs");
const prisma_service_1 = require("../prisma/prisma.service");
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
let ProfilesService = class ProfilesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async upsert(userId, dto) {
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
    async findByUserId(userId) {
        const profile = await this.prisma.profile.findUnique({
            where: { userId },
            include: PROFILE_INCLUDES,
        });
        if (!profile)
            throw new common_1.NotFoundException('Profile not found');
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
    async search(page, limit) {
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
    async addPhoto(userId, filename) {
        const profile = await this.findByUserId(userId);
        if (profile.photos.length >= 4) {
            const filePath = (0, path_1.join)(process.cwd(), 'uploads', filename);
            if (fs.existsSync(filePath))
                fs.unlinkSync(filePath);
            throw new common_1.BadRequestException('Maximum 4 photos allowed per profile.');
        }
        const photoPath = `/uploads/${filename}`;
        const photos = [...profile.photos, photoPath];
        const primaryPhoto = profile.primaryPhoto ?? photoPath;
        return this.prisma.profile.update({
            where: { userId },
            data: { photos, primaryPhoto },
        });
    }
    async deletePhoto(userId, filename) {
        const profile = await this.findByUserId(userId);
        const photoPath = `/uploads/${filename}`;
        if (!profile.photos.includes(photoPath)) {
            throw new common_1.NotFoundException('Photo not found in this profile.');
        }
        const photos = profile.photos.filter((p) => p !== photoPath);
        const primaryPhoto = profile.primaryPhoto === photoPath ? (photos[0] ?? null) : profile.primaryPhoto;
        const filePath = (0, path_1.join)(process.cwd(), 'uploads', filename);
        if (fs.existsSync(filePath))
            fs.unlinkSync(filePath);
        return this.prisma.profile.update({
            where: { userId },
            data: { photos, primaryPhoto },
        });
    }
    async setPrimaryPhoto(userId, photoPath) {
        const profile = await this.findByUserId(userId);
        if (!profile.photos.includes(photoPath)) {
            throw new common_1.BadRequestException('Photo not found in this profile.');
        }
        return this.prisma.profile.update({
            where: { userId },
            data: { primaryPhoto: photoPath },
        });
    }
};
exports.ProfilesService = ProfilesService;
exports.ProfilesService = ProfilesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ProfilesService);
//# sourceMappingURL=profiles.service.js.map