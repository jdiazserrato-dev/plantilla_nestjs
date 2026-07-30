import { ConfigService } from '@nestjs/config';
import { getDatabaseConfig } from './database.config';

describe('getDatabaseConfig', () => {
  const entitiesPath = expect.stringContaining('**/*.entity{.ts,.js}');

  it('should return config with default values when env vars are not set', () => {
    const configService = new ConfigService({});

    const config = getDatabaseConfig(configService);

    expect(config).toMatchObject({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'test',
      synchronize: false,
      logging: false,
    });
    expect(config).toHaveProperty('entities');
  });

  it('should return config with custom environment values', () => {
    const configService = new ConfigService({
      DB_HOST: 'db.example.com',
      DB_PORT: '3307',
      DB_USERNAME: 'admin',
      DB_PASSWORD: 'secret',
      DB_DATABASE: 'production',
    });

    const config = getDatabaseConfig(configService);

    expect(config).toMatchObject({
      type: 'mysql',
      host: 'db.example.com',
      port: '3307',
      username: 'admin',
      password: 'secret',
      database: 'production',
      synchronize: false,
      logging: false,
    });
  });

  it('should enable logging when NODE_ENV is local', () => {
    const configService = new ConfigService({
      NODE_ENV: 'local',
    });

    const config = getDatabaseConfig(configService);

    expect(config.logging).toBe(true);
  });
});
