import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let details: any = null;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      message = typeof exceptionResponse === 'string' 
        ? exceptionResponse 
        : (exceptionResponse as any)?.message || exception.message;
      details = typeof exceptionResponse === 'object' ? exceptionResponse : null;
    } else if (exception instanceof Error) {
      message = exception.message;
      
      // Handle specific error types
      if (exception.name === 'AggregateError') {
        status = HttpStatus.BAD_GATEWAY;
        message = 'External service error';
        details = {
          type: 'AggregateError',
          errors: (exception as any).errors || [],
          message: 'One or more external services are unavailable'
        };
      } else if (exception.message.includes('timeout')) {
        status = HttpStatus.GATEWAY_TIMEOUT;
        message = 'Request timeout';
      } else if (exception.message.includes('ECONNREFUSED')) {
        status = HttpStatus.BAD_GATEWAY;
        message = 'Service unavailable';
      } else if (exception.message.includes('ENOTFOUND')) {
        status = HttpStatus.BAD_GATEWAY;
        message = 'Service not found';
      }
    }

    // Log the error
    this.logger.error(
      `Exception caught: ${message}`,
      exception instanceof Error ? exception.stack : JSON.stringify(exception),
      `${request.method} ${request.url}`,
    );

    // Prepare error response
    const errorResponse = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      message,
      ...(details && { details }),
    };

    // Log additional context for debugging
    if (process.env.APP_MODE === 'Production') {
      this.logger.error('Error Response:', {
        finishedTime: new Date().toISOString(),
        method: request.method,
        url: request.originalUrl,
        status,
        request: {
          method: request.method,
          url: request.originalUrl,
          body: request.body,
        },
        appMode: process.env.APP_MODE,
        error: errorResponse,
      });
    }

    response.status(status).json(errorResponse);
  }
}
