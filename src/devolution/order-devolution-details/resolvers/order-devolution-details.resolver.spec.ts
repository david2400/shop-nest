import {Test, TestingModule} from '@nestjs/testing'
import {OrderDevolutionDetailsResolver} from './order-devolution-details.resolver'
import {OrderDevolutionDetailsService} from '../services/order-devolution-details.service'

describe('OrderDevolutionDetailsResolver', () => {
  let resolver: OrderDevolutionDetailsResolver

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OrderDevolutionDetailsResolver, OrderDevolutionDetailsService],
    }).compile()

    resolver = module.get<OrderDevolutionDetailsResolver>(OrderDevolutionDetailsResolver)
  })

  it('should be defined', () => {
    expect(resolver).toBeDefined()
  })
})
