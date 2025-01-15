import {Test, TestingModule} from '@nestjs/testing'
import {OrderDevolutionResolver} from './order-devolution.resolver'
import {OrderDevolutionService} from '../services/order-devolution.service'

describe('OrderDevolutionResolver', () => {
  let resolver: OrderDevolutionResolver

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OrderDevolutionResolver, OrderDevolutionService],
    }).compile()

    resolver = module.get<OrderDevolutionResolver>(OrderDevolutionResolver)
  })

  it('should be defined', () => {
    expect(resolver).toBeDefined()
  })
})
