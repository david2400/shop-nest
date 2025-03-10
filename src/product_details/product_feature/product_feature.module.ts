import {Module} from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import {ProductFeatureService} from './services/product_feature.service'
import {ProductFeatureResolver} from './resolvers/product_feature.resolver'
import {ProductFeature} from './entities/product_feature.entity'

@Module({
  imports: [TypeOrmModule.forFeature([ProductFeature])],
  exports: [ProductFeatureService],
  providers: [ProductFeatureService, ProductFeatureResolver],
})
export class ProductFeatureModule {}
