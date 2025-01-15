import {Test, TestingModule} from '@nestjs/testing'
import {ProductCombosResolver} from '../resolvers/product-combos.resolver'
import {ProductCombosService} from '../services/product-combos.service'

describe('ProductCombosResolver', () => {
  let resolver: ProductCombosResolver

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductCombosResolver, ProductCombosService],
    }).compile()

    resolver = module.get<ProductCombosResolver>(ProductCombosResolver)
  })

  it('should be defined', () => {
    expect(resolver).toBeDefined()
  })
})
