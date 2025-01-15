import {Test, TestingModule} from '@nestjs/testing'
import {DispatchDetailsService} from './dispatch-details.service'

describe('DispatchDetailsService', () => {
  let service: DispatchDetailsService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DispatchDetailsService],
    }).compile()

    service = module.get<DispatchDetailsService>(DispatchDetailsService)
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })
})
