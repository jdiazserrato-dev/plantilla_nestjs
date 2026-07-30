import { DynamicModule } from '@nestjs/common';

const mockListen = jest.fn().mockResolvedValue(undefined);
const mockSetGlobalPrefix = jest.fn();
const mockUseGlobalPipes = jest.fn();
const mockUseGlobalFilters = jest.fn();
const mockEnableCors = jest.fn();
const mockAppGet = jest.fn().mockReturnValue({ get: jest.fn().mockReturnValue(3000) });

const mockNestFactory = {
  create: jest.fn().mockResolvedValue({
    setGlobalPrefix: mockSetGlobalPrefix,
    useGlobalPipes: mockUseGlobalPipes,
    useGlobalFilters: mockUseGlobalFilters,
    enableCors: mockEnableCors,
    listen: mockListen,
    get: mockAppGet,
  }),
};

jest.mock('@nestjs/core', () => ({
  NestFactory: mockNestFactory,
}));

jest.mock('@nestjs/config', () => ({
  ConfigService: jest.fn(),
}));

jest.mock('../config/swagger.config', () => ({
  setupSwagger: jest.fn(),
}));

jest.mock('./database/database.module', () => ({
  DatabaseModule: {
    forRootAsync: jest.fn().mockResolvedValue({
      module: class MockDb {},
      providers: [],
      exports: [],
    }),
  },
}));

describe('bootstrap', () => {
  beforeAll(async () => {
    await import('./main');
  });

  it('should create Nest application with AppModule', () => {
    expect(mockNestFactory.create).toHaveBeenCalled();
  });

  it('should set global prefix to api/v1', () => {
    expect(mockSetGlobalPrefix).toHaveBeenCalledWith('api/v1');
  });

  it('should enable CORS', () => {
    expect(mockEnableCors).toHaveBeenCalled();
  });

  it('should listen on port 3000', () => {
    expect(mockListen).toHaveBeenCalledWith(3000);
  });
});
