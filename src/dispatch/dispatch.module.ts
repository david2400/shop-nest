import {Module} from '@nestjs/common'
import {DispatchProductModule} from './dispatch-product/dispatch-product.module'
import {DispatchDetailsModule} from './dispatch-details/dispatch-details.module'
import {TrackingModule} from './tracking/tracking.module'

@Module({
  exports: [DispatchProductModule, DispatchDetailsModule, TrackingModule],
  imports: [DispatchProductModule, DispatchDetailsModule, TrackingModule],
})
export class DispatchModule {}
