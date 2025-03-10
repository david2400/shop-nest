import {Module} from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import {Unit} from './entities/unit.entity'
import {UnitsService} from './services/units.service'
import {UnitsResolver} from './resolvers/units.resolver'

@Module({
  imports: [TypeOrmModule.forFeature([Unit])],
  exports: [UnitsService],
  providers: [UnitsService, UnitsResolver],
})
export class UnitsModule {}
