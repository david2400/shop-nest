import {Module} from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import {FavoriteProduct} from './entities/favorite-product.entity'
import {FavoriteProductService} from './services/favorite-product.service'
import {FavoriteProductResolver} from './resolvers/favorite-product.resolver'
import {ProductModule} from '@/src/inventory/product/product.module'

@Module({
  imports: [TypeOrmModule.forFeature([FavoriteProduct]), ProductModule],
  exports: [FavoriteProductService],
  providers: [FavoriteProductService, FavoriteProductResolver],
})
export class FavoriteProductModule {}
