import {Test, TestingModule} from '@nestjs/testing'
import {OrderDevolutionService} from './order-devolution.service'

describe('OrderDevolutionService', () => {
  let service: OrderDevolutionService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OrderDevolutionService],
    }).compile()

    service = module.get<OrderDevolutionService>(OrderDevolutionService)
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })
})
