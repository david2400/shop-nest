import {Test, TestingModule} from '@nestjs/testing'
import {ProductCombosService} from './product-combos.service'

describe('ProductCombosService', () => {
  let service: ProductCombosService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductCombosService],
    }).compile()

    service = module.get<ProductCombosService>(ProductCombosService)
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })
})
