import { DynamicModule, Logger, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource, DataSourceOptions } from 'typeorm';

export const DATABASE_AVAILABLE = 'DATABASE_AVAILABLE';

@Module({})
export class DatabaseModule {
  static async forRootAsync(): Promise<DynamicModule> {
    const logger = new Logger('Database');
    let dbAvailable = false;

    const { config: dotenvConfig } = await import('dotenv');
    dotenvConfig({ path: '.env' });

    const dataSourceConfig: DataSourceOptions = {
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306', 10),
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || 'root',
      database: process.env.DB_DATABASE || 'test',
    };

    try {
      const dataSource = new DataSource(dataSourceConfig);
      await dataSource.initialize();
      await dataSource.destroy();
      dbAvailable = true;
      logger.log('✅ Database connected successfully');
    } catch (error) {
      logger.warn(
        `⚠️ Database not available: ${error instanceof Error ? error.message : 'Unknown error'}. Starting without DB.`,
      );
    }

    return {
      module: DatabaseModule,
      imports: [
        ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
        ...(dbAvailable
          ? [
              TypeOrmModule.forRoot({
                type: 'mysql',
                host: process.env.DB_HOST || 'localhost',
                port: parseInt(process.env.DB_PORT || '3306', 10),
                username: process.env.DB_USERNAME || 'root',
                password: process.env.DB_PASSWORD || 'root',
                database: process.env.DB_DATABASE || 'test',
                entities: [__dirname + '/../**/*.entity{.ts,.js}'],
                synchronize: false,
                logging: process.env.NODE_ENV === 'local',
              }),
            ]
          : []),
      ],
      providers: [
        {
          provide: DATABASE_AVAILABLE,
          useValue: dbAvailable,
        },
      ],
      exports: [DATABASE_AVAILABLE, ...(dbAvailable ? [TypeOrmModule] : [])],
    };
  }
}
