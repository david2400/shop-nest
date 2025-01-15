import {Module} from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import {Supplier} from './entities/supplier.entity'
import {SupplierService} from './services/supplier.service'
import {SupplierResolver} from './resolvers/supplier.resolver'

@Module({
  imports: [TypeOrmModule.forFeature([Supplier])],
  exports: [SupplierService],
  providers: [SupplierService, SupplierResolver],
})
export class SupplierModule {}
