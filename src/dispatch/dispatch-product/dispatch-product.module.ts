import {Module} from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import {DispatchProduct} from './entities/dispatch-product.entity'
import {DispatchProductResolver} from './resolvers/dispatch-product.resolver'
import {DispatchProductService} from './services/dispatch-product.service'

@Module({
  imports: [TypeOrmModule.forFeature([DispatchProduct])],
  exports: [DispatchProductService],
  providers: [DispatchProductResolver, DispatchProductService],
})
export class DispatchProductModule {}
