import {Test, TestingModule} from '@nestjs/testing'
import {ProductFeatureResolver} from './product_feature.resolver'
import {ProductFeatureService} from '../services/product_feature.service'

describe('ProductFeatureResolver', () => {
  let resolver: ProductFeatureResolver

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductFeatureResolver, ProductFeatureService],
    }).compile()

    resolver = module.get<ProductFeatureResolver>(ProductFeatureResolver)
  })

  it('should be defined', () => {
    expect(resolver).toBeDefined()
  })
})
