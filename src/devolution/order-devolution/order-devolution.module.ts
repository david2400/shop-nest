import {Module} from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import {OrderDevolution} from './entities/order-devolution.entity'
import {OrderDevolutionService} from './services/order-devolution.service'
import {OrderDevolutionResolver} from './resolvers/order-devolution.resolver'

@Module({
  imports: [TypeOrmModule.forFeature([OrderDevolution])],
  exports: [OrderDevolutionService],
  providers: [OrderDevolutionService, OrderDevolutionResolver],
})
export class OrderDevolutionModule {}
