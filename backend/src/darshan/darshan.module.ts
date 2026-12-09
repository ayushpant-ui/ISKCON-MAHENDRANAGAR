import { Module } from '@nestjs/common';
import { DarshanService } from './darshan.service.js';

@Module({
  providers: [DarshanService]
})
export class DarshanModule {}
