import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('app')
@Controller()
export class AppController {
  /* istanbul ignore next */
  constructor(private readonly appService: AppService) {}

  @Get('ping')
  @ApiOperation({ summary: 'Health check root' })
  @ApiResponse({ status: 200, description: 'Pong response' })
  ping() {
    return this.appService.ping();
  }
}
