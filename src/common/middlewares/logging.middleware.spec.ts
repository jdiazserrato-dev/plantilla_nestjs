import { Request, Response, NextFunction } from 'express';
import { LoggingMiddleware } from './logging.middleware';

describe('LoggingMiddleware', () => {
  let middleware: LoggingMiddleware;

  const mockRequest: Partial<Request> = {
    method: 'GET',
    originalUrl: '/api/v1/health',
  };

  const mockResponse: Partial<Response> = {
    statusCode: 200,
    on: jest.fn().mockImplementation(function (this: Partial<Response>, event: string, callback: () => void) {
      if (event === 'finish') {
        callback();
      }
      return this as Response;
    }),
  };

  const mockNext: NextFunction = jest.fn();

  beforeEach(() => {
    middleware = new LoggingMiddleware();
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(middleware).toBeDefined();
  });

  it('should call next()', () => {
    middleware.use(
      mockRequest as Request,
      mockResponse as Response,
      mockNext,
    );

    expect(mockNext).toHaveBeenCalled();
  });

  it('should listen for finish event on response', () => {
    middleware.use(
      mockRequest as Request,
      mockResponse as Response,
      mockNext,
    );

    expect(mockResponse.on).toHaveBeenCalledWith('finish', expect.any(Function));
  });
});
