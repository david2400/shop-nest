import {Module} from '@nestjs/common'
import {OrderDevolutionModule} from './order-devolution/order-devolution.module'
import {MotiveDevolutionModule} from './motive-devolution/motive-devolution.module'
import {OrderDevolutionDetailsModule} from './order-devolution-details/order-devolution-details.module'

@Module({
  exports: [OrderDevolutionModule, MotiveDevolutionModule, OrderDevolutionDetailsModule],
  imports: [OrderDevolutionModule, MotiveDevolutionModule, OrderDevolutionDetailsModule],
})
export class DevolutionModule {}
