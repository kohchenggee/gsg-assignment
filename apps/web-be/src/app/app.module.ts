import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from '@org/api-database/prisma-module';
import { TeachersModule } from './teachers/teachers.module';
import { ClassesModule } from './classes/class.module'

import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    PrismaModule,
    TeachersModule,
    ClassesModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}