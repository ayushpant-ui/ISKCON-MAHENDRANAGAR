import { Module } from '@nestjs/common';
import { DarshanService } from './darshan.service.js';
import { UploadModule } from '../upload/upload.module.js';
import { DarshanController } from './darshan.controller.js';

@Module({
  imports: [UploadModule],
  controllers: [DarshanController],
  providers: [DarshanService]
})
export class DarshanModule {}
