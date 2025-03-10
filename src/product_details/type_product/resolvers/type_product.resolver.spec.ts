import {Test, TestingModule} from '@nestjs/testing'
import {TypeProductResolver} from './type_product.resolver'
import {TypeProductService} from '../services/type_product.service'

describe('TypeProductResolver', () => {
  let resolver: TypeProductResolver

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TypeProductResolver, TypeProductService],
    }).compile()

    resolver = module.get<TypeProductResolver>(TypeProductResolver)
  })

  it('should be defined', () => {
    expect(resolver).toBeDefined()
  })
})
