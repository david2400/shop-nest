import {Module} from '@nestjs/common'
import {FeatureService} from './services/feature.service'
import {FeatureResolver} from './resolvers/feature.resolver'
import {TypeOrmModule} from '@nestjs/typeorm'
import {Feature} from './entities/feature.entity'

@Module({
  imports: [TypeOrmModule.forFeature([Feature])],
  exports: [FeatureService],
  providers: [FeatureService, FeatureResolver],
})
export class FeatureModule {}
