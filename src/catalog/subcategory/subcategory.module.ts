import {Module} from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import {Subcategory} from './entities/subcategory.entity'
import {SubcategoryService} from './services/subcategory.service'
import {SubcategoryResolver} from './resolvers/subcategory.resolver'
// import {CategoryModule} from '../category/category.module'

@Module({
  imports: [TypeOrmModule.forFeature([Subcategory])],
  exports: [SubcategoryService],
  providers: [SubcategoryResolver, SubcategoryService],
})
export class SubcategoryModule {}
