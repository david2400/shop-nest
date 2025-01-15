import {Module} from '@nestjs/common'
import {MotiveDevolutionService} from './services/motive-devolution.service'
import {MotiveDevolutionResolver} from './resolvers/motive-devolution.resolver'
import {TypeOrmModule} from '@nestjs/typeorm'
import {MotiveDevolution} from './entities/motive-devolution.entity'

@Module({
  imports: [TypeOrmModule.forFeature([MotiveDevolution])],
  exports: [MotiveDevolutionService],
  providers: [MotiveDevolutionService, MotiveDevolutionResolver],
})
export class MotiveDevolutionModule {}
