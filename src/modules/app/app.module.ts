import {Module} from '@nestjs/common';
import {ConfigModule} from '@nestjs/config';
import {databaseConfig, httpConfig} from '../../config/app.conf';
import {DatabaseModule} from '../database/database.module';
import {HealthModule} from '../health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [() => ({http: httpConfig()}), () => ({database: databaseConfig()})]
    }),
    DatabaseModule,
    HealthModule
  ]
})
export class AppModule {}
