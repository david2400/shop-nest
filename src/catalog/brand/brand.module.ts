import {Module} from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import {Brand} from './entities/brand.entity'
import {BrandService} from './services/brand.service'
import {BrandResolver} from './resolvers/brand.resolver'

@Module({
  imports: [TypeOrmModule.forFeature([Brand])],
  exports: [BrandService],
  providers: [BrandResolver, BrandService],
})
export class BrandModule {}
