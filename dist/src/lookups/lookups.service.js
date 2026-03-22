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
exports.LookupsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let LookupsService = class LookupsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getAll() {
        const [religions, denominations, languages, castes, countries, states, cities, nakshatras, rasis,] = await Promise.all([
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
    getCastes(religionId) {
        return this.prisma.db.caste.findMany({
            where: religionId ? { religionId } : undefined,
            orderBy: { name: 'asc' },
        });
    }
    getStates(countryId) {
        return this.prisma.db.state.findMany({
            where: countryId ? { countryId } : undefined,
            orderBy: { name: 'asc' },
        });
    }
    getCities(stateId) {
        return this.prisma.db.city.findMany({
            where: stateId ? { stateId } : undefined,
            orderBy: { name: 'asc' },
        });
    }
    getDenominations(religionId) {
        return this.prisma.db.denomination.findMany({
            where: religionId ? { religionId } : undefined,
            orderBy: { name: 'asc' },
        });
    }
};
exports.LookupsService = LookupsService;
exports.LookupsService = LookupsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LookupsService);
//# sourceMappingURL=lookups.service.js.map