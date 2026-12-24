import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthController } from './auth/auth.controller.js';
import { AuthService } from './auth/auth.service.js';
import { AuthModule } from './auth/auth.module.js';
import { DarshanController } from './darshan/darshan.controller.js';
import { DarshanModule } from './darshan/darshan.module.js';
import { DonationsModule } from './donations/donations.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { UploadModule } from './upload/upload.module.js';
import { EventsModule } from './events/events.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'backend',
    }),
    AuthModule,
    DarshanModule,
    DonationsModule,
    PrismaModule,
    UploadModule,
    EventsModule,
  ],
  controllers: [AppController],
  providers: [AppService, ],
})
export class AppModule {}
