import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {CategoryService} from '../services/category.service'
import {Category} from '../entities/category.entity'
import {CreateCategoryInput} from '../dto/create-category.input'
import {UpdateCategoryInput} from '../dto/update-category.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {CategoryInput} from '../dto/category.input'

@Resolver(() => Category)
export class CategoryResolver {
  constructor(private readonly categoryService: CategoryService) {}

  @Mutation(() => CategoryInput)
  async createCategory(
    @Args('category') createCategoryInput: CreateCategoryInput
  ): Promise<CategoryInput> {
    return await this.categoryService.create(createCategoryInput)
  }

  @Query(() => [CategoryInput])
  async findAllCategory(): Promise<CategoryInput[]> {
    return await this.categoryService.findAll()
  }

  @Query(() => CategoryInput)
  async findOneCategory(@Args('id', {type: () => Int}) id: number): Promise<CategoryInput> {
    return await this.categoryService.findOne(id)
  }

  @Mutation(() => UpdateResultDto)
  async updateCategory(
    @Args('category') updateCategoryInput: UpdateCategoryInput
  ): Promise<UpdateResultDto> {
    return await this.categoryService.update(updateCategoryInput.id_category, updateCategoryInput)
  }

  @Mutation(() => UpdateResultDto)
  async removeCategory(@Args('id', {type: () => Int}) id: number): Promise<UpdateResultDto> {
    return await this.categoryService.deleteById(id)
  }
}
