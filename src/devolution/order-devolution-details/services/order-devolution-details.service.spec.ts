import {Test, TestingModule} from '@nestjs/testing'
import {OrderDevolutionDetailsService} from './order-devolution-details.service'

describe('OrderDevolutionDetailsService', () => {
  let service: OrderDevolutionDetailsService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OrderDevolutionDetailsService],
    }).compile()

    service = module.get<OrderDevolutionDetailsService>(OrderDevolutionDetailsService)
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })
})
