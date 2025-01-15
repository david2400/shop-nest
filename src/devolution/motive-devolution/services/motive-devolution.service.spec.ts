import {Test, TestingModule} from '@nestjs/testing'
import {MotiveDevolutionService} from './motive-devolution.service'

describe('MotiveDevolutionService', () => {
  let service: MotiveDevolutionService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MotiveDevolutionService],
    }).compile()

    service = module.get<MotiveDevolutionService>(MotiveDevolutionService)
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })
})
