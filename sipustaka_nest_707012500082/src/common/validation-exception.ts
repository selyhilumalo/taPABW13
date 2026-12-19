import { HttpStatus, UnprocessableEntityException, ValidationError } from '@nestjs/common';

export function validationExceptionFactory(errors: ValidationError[]) {
  const formatted: Record<string, string[]> = {};
  for (const error of errors) {
    formatted[error.property] = Object.values(error.constraints ?? {}).map(String);
  }
  return new UnprocessableEntityException({
    statusCode: HttpStatus.UNPROCESSABLE_ENTITY,
    message: 'Data yang diberikan tidak valid.',
    errors: formatted,
  });
}
