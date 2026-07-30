import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { HealthService } from './health.service';

@ApiTags('health')
@Controller('health')
export class HealthController {
  /* istanbul ignore next */
  constructor(private readonly healthService: HealthService) {}

  @Get('ping')
  @ApiOperation({ summary: 'Health check básico' })
  @ApiResponse({ status: 200, description: 'Pong response' })
  ping() {
    return this.healthService.ping();
  }

  @Get()
  @ApiOperation({ summary: 'Health check detallado' })
  @ApiResponse({ status: 200, description: 'Health status' })
  check() {
    return this.healthService.check();
  }
}
