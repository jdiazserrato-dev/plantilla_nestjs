import { HealthCheck } from './health-check.entity';

describe('HealthCheck Entity', () => {
  it('should create an entity instance with default values', () => {
    const entity = new HealthCheck();
    expect(entity).toBeDefined();
    expect(entity.id).toBeUndefined();
    expect(entity.status).toBeUndefined();
    expect(entity.service).toBeUndefined();
    expect(entity.createdAt).toBeUndefined();
  });

  it('should assign properties correctly', () => {
    const entity = new HealthCheck();
    entity.id = 1;
    entity.status = 'ok';
    entity.service = 'test-service';
    entity.createdAt = new Date('2025-01-01');

    expect(entity.id).toBe(1);
    expect(entity.status).toBe('ok');
    expect(entity.service).toBe('test-service');
    expect(entity.createdAt).toEqual(new Date('2025-01-01'));
  });
});
