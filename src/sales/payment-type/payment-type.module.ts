import {Module} from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import {PaymentType} from './entities/payment-type.entity'
import {PaymentTypeService} from './services/payment-type.service'
import {PaymentTypeResolver} from './resolvers/payment-type.resolver'

@Module({
  imports: [TypeOrmModule.forFeature([PaymentType])],
  exports: [PaymentTypeService],
  providers: [PaymentTypeService, PaymentTypeResolver],
})
export class PaymentTypeModule {}
