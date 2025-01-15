import {Module} from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import {ProductCombo} from './entities/product-combo.entity'
import {ProductCombosService} from './services/product-combos.service'
import {ProductCombosResolver} from './resolvers/product-combos.resolver'
import {ProductModule} from '../product/product.module'

@Module({
  imports: [TypeOrmModule.forFeature([ProductCombo]), ProductModule],
  exports: [ProductCombosService],
  providers: [ProductCombosService, ProductCombosResolver],
})
export class ProductCombosModule {}
