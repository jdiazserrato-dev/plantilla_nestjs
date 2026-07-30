jest.mock('./database/database.module', () => {
  const mockModule = { module: class MockDatabaseModule {} };
  return {
    DatabaseModule: {
      forRootAsync: jest.fn().mockResolvedValue({
        module: class MockDatabaseModule {},
        providers: [],
        exports: [],
      }),
    },
  };
});

import { Test, TestingModule } from '@nestjs/testing';
import { AppModule } from './app.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppModule', () => {
  it('should compile the module', async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    expect(module).toBeDefined();
    expect(module.get<AppController>(AppController)).toBeDefined();
    expect(module.get<AppService>(AppService)).toBeDefined();
  });
});
