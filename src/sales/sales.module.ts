import {Module} from '@nestjs/common'
import {OrderModule} from './order/order.module'
import {ProductCombosModule} from '../inventory/product-combos/product-combos.module'
import {PaymentTypeModule} from './payment-type/payment-type.module'

@Module({
  imports: [OrderModule, ProductCombosModule, PaymentTypeModule],
  exports: [OrderModule, ProductCombosModule, PaymentTypeModule],
})
export class SalesModule {}
