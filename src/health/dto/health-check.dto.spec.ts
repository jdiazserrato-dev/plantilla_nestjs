import { HealthCheckDto, QueryHealthDto } from './health-check.dto';
import { validate } from 'class-validator';

describe('HealthCheckDto', () => {
  it('should create a valid dto with all properties', () => {
    const dto = new HealthCheckDto();
    dto.status = 'ok';
    dto.service = 'my-service';

    expect(dto.status).toBe('ok');
    expect(dto.service).toBe('my-service');
  });

  it('should create a valid dto without optional service', () => {
    const dto = new HealthCheckDto();
    dto.status = 'ok';

    expect(dto.status).toBe('ok');
    expect(dto.service).toBeUndefined();
  });

  it('should validate status is a string', async () => {
    const dto = new HealthCheckDto();
    dto.status = 'ok';

    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });

  it('should fail validation when status is empty', async () => {
    const dto = new HealthCheckDto();
    dto.status = '';

    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
  });
});

describe('QueryHealthDto', () => {
  it('should create a valid query dto', () => {
    const dto = new QueryHealthDto();
    dto.service = 'test';
    dto.detailed = true;

    expect(dto.service).toBe('test');
    expect(dto.detailed).toBe(true);
  });

  it('should create empty query dto', () => {
    const dto = new QueryHealthDto();

    expect(dto.service).toBeUndefined();
    expect(dto.detailed).toBeUndefined();
  });
});
