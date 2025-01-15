import {Module} from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import {Category} from './entities/category.entity'
import {CategoryService} from './services/category.service'
import {CategoryResolver} from './resolvers/category.resolver'

@Module({
  imports: [TypeOrmModule.forFeature([Category])],
  exports: [CategoryService],
  providers: [CategoryResolver, CategoryService],
})
export class CategoryModule {}
