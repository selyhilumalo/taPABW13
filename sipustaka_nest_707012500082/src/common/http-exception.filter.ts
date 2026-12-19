import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let body: any = { message: 'Terjadi kesalahan server.' };
    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const result = exception.getResponse();
      body = typeof result === 'string' ? { message: result } : result;
    }

    if (status === HttpStatus.PAYLOAD_TOO_LARGE) {
      status = HttpStatus.UNPROCESSABLE_ENTITY;
      body = {
        message: 'Data yang diberikan tidak valid.',
        errors: { cover: ['Ukuran sampul maksimal 2 MB.'] },
      };
    }
    if (status === HttpStatus.UNPROCESSABLE_ENTITY) {
      body = { message: body.message ?? 'Data yang diberikan tidak valid.', errors: body.errors ?? {} };
    } else if (!body.message) {
      body = { message: 'Permintaan tidak dapat diproses.' };
    }
    response.status(status).json(body);
  }
}
