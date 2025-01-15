import {Test, TestingModule} from '@nestjs/testing'
import {DispatchDetailsResolver} from './dispatch-details.resolver'
import {DispatchDetailsService} from '../services/dispatch-details.service'

describe('DispatchDetailsResolver', () => {
  let resolver: DispatchDetailsResolver

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DispatchDetailsResolver, DispatchDetailsService],
    }).compile()

    resolver = module.get<DispatchDetailsResolver>(DispatchDetailsResolver)
  })

  it('should be defined', () => {
    expect(resolver).toBeDefined()
  })
})
