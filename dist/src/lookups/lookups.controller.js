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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LookupsController = void 0;
const common_1 = require("@nestjs/common");
const lookups_service_1 = require("./lookups.service");
let LookupsController = class LookupsController {
    constructor(lookups) {
        this.lookups = lookups;
    }
    getAll() {
        return this.lookups.getAll();
    }
    getCastes(religionId) {
        return this.lookups.getCastes(religionId ? Number(religionId) : undefined);
    }
    getDenominations(religionId) {
        return this.lookups.getDenominations(religionId ? Number(religionId) : undefined);
    }
    getStates(countryId) {
        return this.lookups.getStates(countryId ? Number(countryId) : undefined);
    }
    getCities(stateId) {
        return this.lookups.getCities(stateId ? Number(stateId) : undefined);
    }
};
exports.LookupsController = LookupsController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], LookupsController.prototype, "getAll", null);
__decorate([
    (0, common_1.Get)('castes'),
    __param(0, (0, common_1.Query)('religionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LookupsController.prototype, "getCastes", null);
__decorate([
    (0, common_1.Get)('denominations'),
    __param(0, (0, common_1.Query)('religionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LookupsController.prototype, "getDenominations", null);
__decorate([
    (0, common_1.Get)('states'),
    __param(0, (0, common_1.Query)('countryId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LookupsController.prototype, "getStates", null);
__decorate([
    (0, common_1.Get)('cities'),
    __param(0, (0, common_1.Query)('stateId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LookupsController.prototype, "getCities", null);
exports.LookupsController = LookupsController = __decorate([
    (0, common_1.Controller)('lookups'),
    __metadata("design:paramtypes", [lookups_service_1.LookupsService])
], LookupsController);
//# sourceMappingURL=lookups.controller.js.map