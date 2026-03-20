import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';
import { Prisma } from '../generated/prisma/client';

@Catch(
  Prisma.PrismaClientKnownRequestError,
  Prisma.PrismaClientValidationError,
  Prisma.PrismaClientUnknownRequestError,
)
export class PrismaExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(PrismaExceptionFilter.name);

  catch(
    exception:
      | Prisma.PrismaClientKnownRequestError
      | Prisma.PrismaClientValidationError
      | Prisma.PrismaClientUnknownRequestError,
    host: ArgumentsHost,
  ) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'An unexpected database error occurred.';

    if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      switch (exception.code) {
        // Unique constraint violation
        case 'P2002': {
          const targets = exception.meta?.target as string[] | string | undefined;
          const fields = Array.isArray(targets)
            ? targets
            : typeof targets === 'string'
            ? [targets]
            : [];
          const field = fields[0] ?? 'field';
          const label = field.charAt(0).toUpperCase() + field.slice(1);
          message = `${label} is already in use.`;
          status = HttpStatus.CONFLICT;
          break;
        }

        // Record not found (for update/delete operations)
        case 'P2025': {
          const cause = (exception.meta?.cause as string) ?? '';
          message = cause || 'Record not found.';
          status = HttpStatus.NOT_FOUND;
          break;
        }

        // Record doesn't exist
        case 'P2001':
          message = 'The requested record does not exist.';
          status = HttpStatus.NOT_FOUND;
          break;

        // Foreign key constraint violation
        case 'P2003': {
          const fieldName = (exception.meta?.field_name as string) ?? 'field';
          message = `Related record not found for ${fieldName}.`;
          status = HttpStatus.BAD_REQUEST;
          break;
        }

        // Value too long for column
        case 'P2000': {
          const columnType = (exception.meta?.column_type as string) ?? 'field';
          message = `The value provided is too long for ${columnType}.`;
          status = HttpStatus.BAD_REQUEST;
          break;
        }

        // Constraint violation
        case 'P2004':
          message = 'A database constraint was violated.';
          status = HttpStatus.BAD_REQUEST;
          break;

        // Required relation violation
        case 'P2014':
          message = 'The change violates a required relation between records.';
          status = HttpStatus.BAD_REQUEST;
          break;

        // Null constraint violation
        case 'P2011': {
          const constraintField = (exception.meta?.constraint as string) ?? 'field';
          message = `${constraintField} is required and cannot be null.`;
          status = HttpStatus.BAD_REQUEST;
          break;
        }

        default:
          this.logger.error(
            `Unhandled Prisma error [${exception.code}]: ${exception.message}`,
            exception.stack,
          );
          message = 'A database error occurred. Please try again.';
          status = HttpStatus.INTERNAL_SERVER_ERROR;
      }
    } else if (exception instanceof Prisma.PrismaClientValidationError) {
      message = 'Invalid data provided to the database.';
      status = HttpStatus.BAD_REQUEST;
      this.logger.warn(`Prisma validation error: ${exception.message}`);
    } else {
      this.logger.error(`Unknown Prisma error: ${exception.message}`, exception.stack);
    }

    response.status(status).json({ statusCode: status, message });
  }
}
