import {Test, TestingModule} from '@nestjs/testing'
import {FavoriteProductResolver} from './favorite-product.resolver'
import {FavoriteProductService} from '../services/favorite-product.service'

describe('FavoriteProductResolver', () => {
  let resolver: FavoriteProductResolver

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FavoriteProductResolver, FavoriteProductService],
    }).compile()

    resolver = module.get<FavoriteProductResolver>(FavoriteProductResolver)
  })

  it('should be defined', () => {
    expect(resolver).toBeDefined()
  })
})
