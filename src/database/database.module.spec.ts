jest.mock('dotenv', () => ({
  config: jest.fn(),
  parse: jest.fn().mockReturnValue({}),
}));

let mockDataSource: { initialize: jest.Mock; destroy: jest.Mock };

jest.mock('typeorm', () => ({
  DataSource: jest.fn(() => mockDataSource),
  DataSourceOptions: {},
}));

jest.mock('@nestjs/typeorm', () => ({
  TypeOrmModule: {
    forRoot: jest.fn().mockReturnValue({
      module: class MockTypeOrmModule {},
    }),
  },
}));

import { DatabaseModule } from './database.module';

describe('DatabaseModule', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockDataSource = {
      initialize: jest.fn().mockResolvedValue(undefined),
      destroy: jest.fn().mockResolvedValue(undefined),
    };
    delete process.env.DB_HOST;
    delete process.env.DB_PORT;
    delete process.env.DB_USERNAME;
    delete process.env.DB_PASSWORD;
    delete process.env.DB_DATABASE;
  });

  describe('forRootAsync', () => {
    describe('when database is available', () => {
      let dynamicModule: DynamicModule;

      beforeEach(async () => {
        dynamicModule = await DatabaseModule.forRootAsync();
      });

      it('should return a DynamicModule', () => {
        expect(dynamicModule.module).toBeDefined();
      });

      it('should include ConfigModule and TypeOrmModule in imports', () => {
        expect(dynamicModule.imports).toBeDefined();
        expect(dynamicModule.imports!.length).toBe(2);
      });

      it('should provide DATABASE_AVAILABLE as true', () => {
        const provider = dynamicModule.providers!.find(
          (p: any) => p.provide === 'DATABASE_AVAILABLE',
        ) as any;
        expect(provider.useValue).toBe(true);
      });
    });

    describe('when database is not available', () => {
      let dynamicModule: DynamicModule;

      beforeEach(async () => {
        mockDataSource.initialize.mockRejectedValue(
          new Error('Connection refused'),
        );
        dynamicModule = await DatabaseModule.forRootAsync();
      });

      it('should return a DynamicModule without TypeOrmModule', () => {
        expect(dynamicModule.imports).toBeDefined();
        expect(dynamicModule.imports!.length).toBe(1);
      });

      it('should provide DATABASE_AVAILABLE as false', () => {
        const provider = dynamicModule.providers!.find(
          (p: any) => p.provide === 'DATABASE_AVAILABLE',
        ) as any;
        expect(provider.useValue).toBe(false);
      });
    });

    describe('when database throws a non-Error', () => {
      let dynamicModule: DynamicModule;

      beforeEach(async () => {
        mockDataSource.initialize.mockRejectedValue('string error');
        dynamicModule = await DatabaseModule.forRootAsync();
      });

      it('should still return a DynamicModule without TypeOrmModule', () => {
        expect(dynamicModule.imports).toBeDefined();
        expect(dynamicModule.imports!.length).toBe(1);
      });
    });
  });
});
