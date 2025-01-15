import {Module} from '@nestjs/common'
import {ProductModule} from './product/product.module'
import {ProductCombosModule} from './product-combos/product-combos.module'
import {SupplierModule} from './supplier/supplier.module'
import {CombosModule} from './combos/combos.module'

@Module({
  imports: [SupplierModule, ProductModule, ProductCombosModule, CombosModule],
  exports: [SupplierModule, ProductModule, ProductCombosModule, CombosModule],
})
export class InventoryModule {}
