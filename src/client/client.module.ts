import {Module} from '@nestjs/common'
import {FavoriteProductModule} from './favorite-product/favorite-product.module'

@Module({
  exports: [FavoriteProductModule],
  imports: [FavoriteProductModule],
})
export class ClientModule {}
