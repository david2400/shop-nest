import {Module} from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import {TypeProduct} from './entities/type-product.entity'
import {TypeProductService} from './services/type-product.service'
import {TypeProductResolver} from './resolvers/type-product.resolver'

@Module({
  imports: [TypeOrmModule.forFeature([TypeProduct])],
  exports: [TypeProductService],
  providers: [TypeProductService, TypeProductResolver],
})
export class TypeProductModule {}
