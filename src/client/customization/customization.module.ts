import {Module} from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import {Customization} from './entities/customization.entity'
import {CustomizationService} from './services/customization.service'
import {CustomizationResolver} from './resolvers/customization.resolver'

@Module({
  imports: [TypeOrmModule.forFeature([Customization])],
  exports: [CustomizationService],
  providers: [CustomizationResolver, CustomizationService],
})
export class CustomizationModule {}
