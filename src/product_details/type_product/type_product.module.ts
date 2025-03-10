import {Module} from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import {TypeProduct} from './entities/type_product.entity'
import {TypeProductService} from './services/type_product.service'
import {TypeProductResolver} from './resolvers/type_product.resolver'

@Module({
  imports: [TypeOrmModule.forFeature([TypeProduct])],
  exports: [TypeProductService],
  providers: [TypeProductService, TypeProductResolver],
})
export class TypeProductModule {}
