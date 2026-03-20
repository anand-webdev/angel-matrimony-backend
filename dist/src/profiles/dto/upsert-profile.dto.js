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
exports.UpsertProfileDto = void 0;
const class_validator_1 = require("class-validator");
const client_1 = require("../../generated/prisma/client");
class UpsertProfileDto {
}
exports.UpsertProfileDto = UpsertProfileDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpsertProfileDto.prototype, "age", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(client_1.Gender),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpsertProfileDto.prototype, "gender", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(client_1.Religion),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpsertProfileDto.prototype, "religion", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(client_1.ChristianDenomination),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpsertProfileDto.prototype, "denomination", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpsertProfileDto.prototype, "caste", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(client_1.Language),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpsertProfileDto.prototype, "motherTongue", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpsertProfileDto.prototype, "education", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpsertProfileDto.prototype, "occupation", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpsertProfileDto.prototype, "annualIncome", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpsertProfileDto.prototype, "city", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpsertProfileDto.prototype, "state", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpsertProfileDto.prototype, "country", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpsertProfileDto.prototype, "bio", void 0);
//# sourceMappingURL=upsert-profile.dto.js.map