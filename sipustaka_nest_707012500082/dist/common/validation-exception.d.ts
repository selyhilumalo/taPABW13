import { UnprocessableEntityException, ValidationError } from '@nestjs/common';
export declare function validationExceptionFactory(errors: ValidationError[]): UnprocessableEntityException;
