import {Module} from '@nestjs/common'
import {CombosService} from './services/combos.service'
import {CombosResolver} from './resolvers/combos.resolver'
import {TypeOrmModule} from '@nestjs/typeorm'
import {Combo} from './entities/combo.entity'

@Module({
  imports: [TypeOrmModule.forFeature([Combo])],
  exports: [CombosService],
  providers: [CombosResolver, CombosService],
})
export class CombosModule {}
