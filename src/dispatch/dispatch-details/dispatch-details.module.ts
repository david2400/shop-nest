import {Module} from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import {DispatchDetail} from './entities/dispatch-detail.entity'
import {DispatchDetailsService} from './services/dispatch-details.service'
import {DispatchDetailsResolver} from './resolvers/dispatch-details.resolver'

@Module({
  imports: [TypeOrmModule.forFeature([DispatchDetail])],
  exports: [DispatchDetailsService],
  providers: [DispatchDetailsResolver, DispatchDetailsService],
})
export class DispatchDetailsModule {}
