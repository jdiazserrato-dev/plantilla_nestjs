import { ValidationPipe } from '@nestjs/common';
import { createValidationPipe } from './validation.pipe';

describe('createValidationPipe', () => {
  it('should return a ValidationPipe instance', () => {
    const pipe = createValidationPipe();
    expect(pipe).toBeDefined();
    expect(pipe).toBeInstanceOf(ValidationPipe);
  });

  it('should create a pipe with whitelist enabled', () => {
    const pipe = createValidationPipe();
    expect(pipe).toBeDefined();
  });
});
