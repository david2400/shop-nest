import {Test, TestingModule} from '@nestjs/testing'
import {MotiveDevolutionResolver} from './motive-devolution.resolver'
import {MotiveDevolutionService} from '../services/motive-devolution.service'

describe('MotiveDevolutionResolver', () => {
  let resolver: MotiveDevolutionResolver

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MotiveDevolutionResolver, MotiveDevolutionService],
    }).compile()

    resolver = module.get<MotiveDevolutionResolver>(MotiveDevolutionResolver)
  })

  it('should be defined', () => {
    expect(resolver).toBeDefined()
  })
})
