import { IsString, IsOptional, MinLength, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class HealthCheckDto {
  @ApiProperty({ description: 'Status del health check', example: 'ok' })
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  status!: string;

  @ApiPropertyOptional({ description: 'Nombre del servicio' })
  @IsString()
  @IsOptional()
  @MinLength(1)
  @MaxLength(100)
  service?: string;
}

export class QueryHealthDto {
  @ApiPropertyOptional({ description: 'Filtrar por servicio' })
  @IsString()
  @IsOptional()
  service?: string;

  @ApiPropertyOptional({ description: 'Incluir detalles' })
  @IsOptional()
  detailed?: boolean;
}
