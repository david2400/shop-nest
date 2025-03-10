import {Module} from '@nestjs/common'
import {FeatureModule} from './feature/feature.module'
import {UnitsModule} from './units/units.module'
import {TypeProductModule} from './type_product/type_product.module'
import {ProductFeatureModule} from './product_feature/product_feature.module'

@Module({
  imports: [FeatureModule, UnitsModule, TypeProductModule, ProductFeatureModule],
  exports: [FeatureModule, UnitsModule, TypeProductModule, ProductFeatureModule],
})
export class ProductDetailsModule {}
