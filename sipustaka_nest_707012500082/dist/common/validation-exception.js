import { HttpStatus, UnprocessableEntityException } from '@nestjs/common';
export function validationExceptionFactory(errors) {
    const formatted = {};
    for (const error of errors) {
        formatted[error.property] = Object.values(error.constraints ?? {}).map(String);
    }
    return new UnprocessableEntityException({
        statusCode: HttpStatus.UNPROCESSABLE_ENTITY,
        message: 'Data yang diberikan tidak valid.',
        errors: formatted,
    });
}
//# sourceMappingURL=validation-exception.js.map