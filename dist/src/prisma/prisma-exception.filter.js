"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var PrismaExceptionFilter_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaExceptionFilter = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("../generated/prisma/client");
let PrismaExceptionFilter = PrismaExceptionFilter_1 = class PrismaExceptionFilter {
    constructor() {
        this.logger = new common_1.Logger(PrismaExceptionFilter_1.name);
    }
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        let status = common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        let message = 'An unexpected database error occurred.';
        if (exception instanceof client_1.Prisma.PrismaClientKnownRequestError) {
            switch (exception.code) {
                case 'P2002': {
                    const targets = exception.meta?.target;
                    const fields = Array.isArray(targets)
                        ? targets
                        : typeof targets === 'string'
                            ? [targets]
                            : [];
                    const field = fields[0] ?? 'field';
                    const label = field.charAt(0).toUpperCase() + field.slice(1);
                    message = `${label} is already in use.`;
                    status = common_1.HttpStatus.CONFLICT;
                    break;
                }
                case 'P2025': {
                    const cause = exception.meta?.cause ?? '';
                    message = cause || 'Record not found.';
                    status = common_1.HttpStatus.NOT_FOUND;
                    break;
                }
                case 'P2001':
                    message = 'The requested record does not exist.';
                    status = common_1.HttpStatus.NOT_FOUND;
                    break;
                case 'P2003': {
                    const fieldName = exception.meta?.field_name ?? 'field';
                    message = `Related record not found for ${fieldName}.`;
                    status = common_1.HttpStatus.BAD_REQUEST;
                    break;
                }
                case 'P2000': {
                    const columnType = exception.meta?.column_type ?? 'field';
                    message = `The value provided is too long for ${columnType}.`;
                    status = common_1.HttpStatus.BAD_REQUEST;
                    break;
                }
                case 'P2004':
                    message = 'A database constraint was violated.';
                    status = common_1.HttpStatus.BAD_REQUEST;
                    break;
                case 'P2014':
                    message = 'The change violates a required relation between records.';
                    status = common_1.HttpStatus.BAD_REQUEST;
                    break;
                case 'P2011': {
                    const constraintField = exception.meta?.constraint ?? 'field';
                    message = `${constraintField} is required and cannot be null.`;
                    status = common_1.HttpStatus.BAD_REQUEST;
                    break;
                }
                default:
                    this.logger.error(`Unhandled Prisma error [${exception.code}]: ${exception.message}`, exception.stack);
                    message = 'A database error occurred. Please try again.';
                    status = common_1.HttpStatus.INTERNAL_SERVER_ERROR;
            }
        }
        else if (exception instanceof client_1.Prisma.PrismaClientValidationError) {
            message = 'Invalid data provided to the database.';
            status = common_1.HttpStatus.BAD_REQUEST;
            this.logger.warn(`Prisma validation error: ${exception.message}`);
        }
        else {
            this.logger.error(`Unknown Prisma error: ${exception.message}`, exception.stack);
        }
        response.status(status).json({ statusCode: status, message });
    }
};
exports.PrismaExceptionFilter = PrismaExceptionFilter;
exports.PrismaExceptionFilter = PrismaExceptionFilter = PrismaExceptionFilter_1 = __decorate([
    (0, common_1.Catch)(client_1.Prisma.PrismaClientKnownRequestError, client_1.Prisma.PrismaClientValidationError, client_1.Prisma.PrismaClientUnknownRequestError)
], PrismaExceptionFilter);
//# sourceMappingURL=prisma-exception.filter.js.map