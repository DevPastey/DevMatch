import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { MongoServerError } from 'mongodb';
import mongoose from 'mongoose';

// 1. Catch both Mongo and Mongoose errors
@Catch(MongoServerError, mongoose.Error)
export class MongoExceptionFilter implements ExceptionFilter {
  catch(exception: MongoServerError | mongoose.Error, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    const errorName = exception.name;

    // 2. Handle Native MongoDB Server Errors (like 11000 Duplicate)
    if (exception instanceof MongoServerError) {
      if (exception.code === 11000) {
        status = HttpStatus.CONFLICT;
        const keyValue = exception.keyValue as Record<string, string | number>;
        const field = keyValue ? Object.keys(keyValue)[0] : 'field';
        const value = keyValue ? keyValue[field] : 'unknown';
        message = `The ${field} '${value}' is already taken.`;
      }
    }

    // 3. Handle Mongoose-specific Errors
    else if (exception instanceof mongoose.Error.CastError) {
      status = HttpStatus.NOT_FOUND;
      message = `Invalid ${exception.path}: ${exception.value}`;
    } else if (exception instanceof mongoose.Error.ValidationError) {
      status = HttpStatus.BAD_REQUEST;
      message = Object.values(exception.errors)
        .map((val) => val.message)
        .join(', ');
    }

    response.status(status).json({
      statusCode: status,
      message,
      error: errorName,
    });
  }
}
