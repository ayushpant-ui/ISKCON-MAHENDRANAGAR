import { Module } from '@nestjs/common';
import { EventsService } from './events.service.js';
import { EventsController } from './events.controller.js';
import { UploadModule } from '../upload/upload.module.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [UploadModule,PrismaModule],
  providers: [EventsService],
  controllers: [EventsController]
})
export class EventsModule {}
