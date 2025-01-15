import {Module} from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import {Tracking} from './entities/tracking.entity'
import {TrackingService} from './services/tracking.service'
import {TrackingResolver} from './resolvers/tracking.resolver'

@Module({
  imports: [TypeOrmModule.forFeature([Tracking])],
  exports: [TrackingService],
  providers: [TrackingResolver, TrackingService],
})
export class TrackingModule {}
