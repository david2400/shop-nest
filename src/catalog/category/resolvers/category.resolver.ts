import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {CategoryService} from '../services/category.service'
import {Category} from '../entities/category.entity'
import {CreateCategoryInput} from '../dto/create-category.input'
import {UpdateCategoryInput} from '../dto/update-category.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => Category)
export class CategoryResolver {
  constructor(private readonly categoryService: CategoryService) {}

  @Mutation(() => Category)
  createCategory(@Args('category') createCategoryInput: CreateCategoryInput) {
    return this.categoryService.create(createCategoryInput)
  }

  @Query(() => [Category])
  findAllCategory() {
    return this.categoryService.findAll()
  }

  @Query(() => Category)
  findOneCategory(@Args('id', {type: () => Int}) id: number) {
    return this.categoryService.findOne(id)
  }

  @Mutation(() => Category)
  updateCategory(@Args('category') updateCategoryInput: UpdateCategoryInput) {
    return this.categoryService.update(updateCategoryInput.id_category, updateCategoryInput)
  }

  @Mutation(() => UpdateResultDto)
  removeCategory(@Args('id', {type: () => Int}) id: number) {
    return this.categoryService.delete(id)
  }
}
