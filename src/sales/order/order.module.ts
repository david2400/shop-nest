import {Module} from '@nestjs/common'
import {OrderService} from './services/order.service'
import {OrderResolver} from './resolvers/order.resolver'
import {TypeOrmModule} from '@nestjs/typeorm'
import {Order} from './entities/order.entity'

@Module({
  imports: [TypeOrmModule.forFeature([Order])],
  exports: [OrderService],
  providers: [OrderService, OrderResolver],
})
export class OrderModule {}
