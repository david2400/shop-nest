import {Test, TestingModule} from '@nestjs/testing'
import {CombosResolver} from './combos.resolver'
import {CombosService} from '../services/combos.service'

describe('CombosResolver', () => {
  let resolver: CombosResolver

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CombosResolver, CombosService],
    }).compile()

    resolver = module.get<CombosResolver>(CombosResolver)
  })

  it('should be defined', () => {
    expect(resolver).toBeDefined()
  })
})
