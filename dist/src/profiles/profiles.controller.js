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
exports.ProfilesController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const path_1 = require("path");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const profiles_service_1 = require("./profiles.service");
const upsert_profile_dto_1 = require("./dto/upsert-profile.dto");
const set_primary_photo_dto_1 = require("./dto/set-primary-photo.dto");
const photoUploadOptions = {
    storage: (0, multer_1.diskStorage)({
        destination: (0, path_1.join)(process.cwd(), 'uploads'),
        filename: (_req, file, cb) => {
            const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}${(0, path_1.extname)(file.originalname)}`;
            cb(null, unique);
        },
    }),
    fileFilter: (_req, file, cb) => {
        if (!file.mimetype.match(/^image\/(jpeg|jpg|png|webp)$/)) {
            return cb(new common_1.BadRequestException('Only JPG, PNG, and WebP images are allowed.'), false);
        }
        cb(null, true);
    },
    limits: { fileSize: 5 * 1024 * 1024 },
};
let ProfilesController = class ProfilesController {
    constructor(profilesService) {
        this.profilesService = profilesService;
    }
    upsertMyProfile(req, dto) {
        return this.profilesService.upsert(req.user.id, dto);
    }
    getMyProfile(req) {
        return this.profilesService.findByUserId(req.user.id);
    }
    findAll() {
        return this.profilesService.findAll();
    }
    search(page, limit) {
        const p = Math.max(1, parseInt(page ?? '1', 10) || 1);
        const l = Math.min(50, Math.max(1, parseInt(limit ?? '12', 10) || 12));
        return this.profilesService.search(p, l);
    }
    findOne(userId) {
        return this.profilesService.findByUserId(userId);
    }
    uploadPhoto(req, file) {
        if (!file)
            throw new common_1.BadRequestException('No image file provided.');
        return this.profilesService.addPhoto(req.user.id, file.filename);
    }
    deletePhoto(req, filename) {
        return this.profilesService.deletePhoto(req.user.id, filename);
    }
    setPrimaryPhoto(req, dto) {
        return this.profilesService.setPrimaryPhoto(req.user.id, dto.photoPath);
    }
};
exports.ProfilesController = ProfilesController;
__decorate([
    (0, common_1.Put)('me'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, upsert_profile_dto_1.UpsertProfileDto]),
    __metadata("design:returntype", void 0)
], ProfilesController.prototype, "upsertMyProfile", null);
__decorate([
    (0, common_1.Get)('me'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ProfilesController.prototype, "getMyProfile", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ProfilesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], ProfilesController.prototype, "search", null);
__decorate([
    (0, common_1.Get)(':userId'),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProfilesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)('me/photos'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('photo', photoUploadOptions)),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], ProfilesController.prototype, "uploadPhoto", null);
__decorate([
    (0, common_1.Delete)('me/photos/:filename'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('filename')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ProfilesController.prototype, "deletePhoto", null);
__decorate([
    (0, common_1.Put)('me/primary-photo'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, set_primary_photo_dto_1.SetPrimaryPhotoDto]),
    __metadata("design:returntype", void 0)
], ProfilesController.prototype, "setPrimaryPhoto", null);
exports.ProfilesController = ProfilesController = __decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('profiles'),
    __metadata("design:paramtypes", [profiles_service_1.ProfilesService])
], ProfilesController);
//# sourceMappingURL=profiles.controller.js.map