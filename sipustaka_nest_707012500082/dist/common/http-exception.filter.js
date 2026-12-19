var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Catch, HttpException, HttpStatus } from '@nestjs/common';
let HttpExceptionFilter = class HttpExceptionFilter {
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        let status = HttpStatus.INTERNAL_SERVER_ERROR;
        let body = { message: 'Terjadi kesalahan server.' };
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
        }
        else if (!body.message) {
            body = { message: 'Permintaan tidak dapat diproses.' };
        }
        response.status(status).json(body);
    }
};
HttpExceptionFilter = __decorate([
    Catch()
], HttpExceptionFilter);
export { HttpExceptionFilter };
//# sourceMappingURL=http-exception.filter.js.map