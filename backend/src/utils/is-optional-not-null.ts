import { ValidateIf } from 'class-validator';

/**
 * Like `@IsOptional()`, but only a missing value skips validation: `null` is validated
 * (and rejected by `@IsArray()` etc.), as the services only default `undefined`
 */
export const IsOptionalNotNull = (): PropertyDecorator =>
  ValidateIf((_, value) => value !== undefined);
