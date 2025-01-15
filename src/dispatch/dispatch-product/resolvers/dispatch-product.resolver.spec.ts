import {Test, TestingModule} from '@nestjs/testing'
import {DispatchProductResolver} from './dispatch-product.resolver'
import {DispatchProductService} from '../services/dispatch-product.service'

describe('DispatchProductResolver', () => {
  let resolver: DispatchProductResolver

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DispatchProductResolver, DispatchProductService],
    }).compile()

    resolver = module.get<DispatchProductResolver>(DispatchProductResolver)
  })

  it('should be defined', () => {
    expect(resolver).toBeDefined()
  })
})
