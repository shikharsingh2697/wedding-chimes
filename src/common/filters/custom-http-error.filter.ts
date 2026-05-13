import {ArgumentsHost, Catch, ExceptionFilter} from '@nestjs/common';
import {Response} from 'express';
import {CustomHttpError} from '../errors/custom.error';

@Catch(CustomHttpError)
export class CustomHttpErrorFilter implements ExceptionFilter {
  catch(exception: CustomHttpError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    response.status(exception.statusCode).json({
      statusCode: exception.statusCode,
      message: exception.message
    });
  }
}
