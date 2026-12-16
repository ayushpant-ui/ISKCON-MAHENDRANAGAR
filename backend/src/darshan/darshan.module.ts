import { Module } from '@nestjs/common';
import { DarshanService } from './darshan.service.js';
import { UploadModule } from '../upload/upload.module.js';

@Module({
  imports: [UploadModule],
  providers: [DarshanService]
})
export class DarshanModule {}
