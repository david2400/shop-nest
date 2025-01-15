import {Module} from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import {OrderDevolutionDetailsService} from './services/order-devolution-details.service'
import {OrderDevolutionDetailsResolver} from './resolvers/order-devolution-details.resolver'
import {OrderDevolution} from '../order-devolution/entities/order-devolution.entity'

@Module({
  imports: [TypeOrmModule.forFeature([OrderDevolution])],
  exports: [OrderDevolutionDetailsService],
  providers: [OrderDevolutionDetailsService, OrderDevolutionDetailsResolver],
})
export class OrderDevolutionDetailsModule {}
