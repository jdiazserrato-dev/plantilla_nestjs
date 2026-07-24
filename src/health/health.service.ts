import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  ping() {
    return { status: 'ok', message: 'pong' };
  }

  async check() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }
}
