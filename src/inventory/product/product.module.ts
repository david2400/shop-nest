import {Module} from '@nestjs/common'
import {ProductService} from './services/product.service'
import {ProductResolver} from './resolvers/product.resolver'
import {TypeOrmModule} from '@nestjs/typeorm'
import {Product} from './entities/product.entity'
// import {CategoryModule} from '@/src/catalog/category/category.module'
// import {BrandModule} from '@/src/catalog/brand/brand.module'
// import {SupplierModule} from '../supplier/supplier.module'

@Module({
  imports: [TypeOrmModule.forFeature([Product])],
  exports: [ProductService],
  providers: [ProductService, ProductResolver],
})
export class ProductModule {}
