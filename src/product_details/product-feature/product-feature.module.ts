import {Module} from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import {ProductFeatureService} from './services/product-feature.service'
import {ProductFeatureResolver} from './resolvers/product-feature.resolver'
import {ProductFeature} from './entities/product-feature.entity'

@Module({
  imports: [TypeOrmModule.forFeature([ProductFeature])],
  exports: [ProductFeatureService],
  providers: [ProductFeatureService, ProductFeatureResolver],
})
export class ProductFeatureModule {}
