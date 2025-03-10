import {Module} from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import {OrderDevolutionDetail} from './entities/order-devolution-detail.entity'
import {OrderDevolutionDetailsService} from './services/order-devolution-details.service'
import {OrderDevolutionDetailsResolver} from './resolvers/order-devolution-details.resolver'

@Module({
  imports: [TypeOrmModule.forFeature([OrderDevolutionDetail])],
  exports: [OrderDevolutionDetailsService],
  providers: [OrderDevolutionDetailsService, OrderDevolutionDetailsResolver],
})
export class OrderDevolutionDetailsModule {}
