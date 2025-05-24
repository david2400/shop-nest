import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {SubcategoryService} from '../services/subcategory.service'
import {CreateSubcategoryInput} from '../dto/create-subcategory.input'
import {UpdateSubcategoryInput} from '../dto/update-subcategory.input'
import {Subcategory} from '../entities/subcategory.entity'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {SubcategoryInput} from '../dto/subcategory.input'

@Resolver(() => Subcategory)
export class SubcategoryResolver {
  constructor(private readonly subcategoryService: SubcategoryService) {}

  @Mutation(() => SubcategoryInput)
  async createSubcategory(
    @Args('subcategory') createSubcategoryInput: CreateSubcategoryInput
  ): Promise<SubcategoryInput> {
    return await this.subcategoryService.createSubcategory(createSubcategoryInput)
  }

  @Query(() => [SubcategoryInput])
  async findAllSubcategory(): Promise<SubcategoryInput[]> {
    return await this.subcategoryService.findAll()
  }

  @Query(() => SubcategoryInput)
  async findOneSubcategory(@Args('id', {type: () => Int}) id: number): Promise<SubcategoryInput> {
    return await this.subcategoryService.findOne(id)
  }

  @Mutation(() => UpdateResultDto)
  async updateSubcategory(
    @Args('subcategory') updateSubcategoryInput: UpdateSubcategoryInput
  ): Promise<UpdateResultDto> {
    return await this.subcategoryService.update(
      updateSubcategoryInput.id_subcategory,
      updateSubcategoryInput
    )
  }

  @Mutation(() => UpdateResultDto)
  async removeSubcategory(@Args('id', {type: () => Int}) id: number): Promise<UpdateResultDto> {
    return await this.subcategoryService.deleteById(id)
  }
}
