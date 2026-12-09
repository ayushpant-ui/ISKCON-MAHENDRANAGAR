import { Test, TestingModule } from '@nestjs/testing';
import { DarshanService } from './darshan.service.js';

describe('DarshanService', () => {
  let service: DarshanService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DarshanService],
    }).compile();

    service = module.get<DarshanService>(DarshanService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
