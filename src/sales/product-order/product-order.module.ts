import {Module} from '@nestjs/common'
import {ProductOrderService} from './services/product-order.service'
import {ProductOrderResolver} from './resolvers/product-order.resolver'
import {ProductOrder} from './entities/product-order.entity'
import {ProductModule} from '@/src/inventory/product/product.module'
import {OrderModule} from '../order/order.module'
import {TypeOrmModule} from '@nestjs/typeorm'

@Module({
  imports: [TypeOrmModule.forFeature([ProductOrder]), ProductModule, OrderModule],
  exports: [ProductOrderService],
  providers: [ProductOrderResolver, ProductOrderService],
})
export class ProductOrderModule {}
