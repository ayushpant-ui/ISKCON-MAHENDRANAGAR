import { Test, TestingModule } from '@nestjs/testing';
import { DarshanController } from './darshan.controller.js';

describe('DarshanController', () => {
  let controller: DarshanController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DarshanController],
    }).compile();

    controller = module.get<DarshanController>(DarshanController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
