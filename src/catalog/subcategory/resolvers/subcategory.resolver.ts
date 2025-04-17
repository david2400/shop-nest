import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {SubcategoryService} from '../services/subcategory.service'
import {CreateSubcategoryInput} from '../dto/create-subcategory.input'
import {UpdateSubcategoryInput} from '../dto/update-subcategory.input'
import {Subcategory} from '../entities/subcategory.entity'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => Subcategory)
export class SubcategoryResolver {
  constructor(private readonly subcategoryService: SubcategoryService) {}

  @Mutation(() => Subcategory)
  createSubcategory(@Args('subcategory') createSubcategoryInput: CreateSubcategoryInput) {
    return this.subcategoryService.createSubcategory(createSubcategoryInput)
  }

  @Query(() => [Subcategory])
  findAllSubcategory() {
    return this.subcategoryService.findAll()
  }

  @Query(() => Subcategory)
  findOneSubcategory(@Args('id', {type: () => Int}) id: number) {
    return this.subcategoryService.findOne(id)
  }

  @Mutation(() => Subcategory)
  updateSubcategory(@Args('subcategory') updateSubcategoryInput: UpdateSubcategoryInput) {
    return this.subcategoryService.update(
      updateSubcategoryInput.id_subcategory,
      updateSubcategoryInput
    )
  }

  @Mutation(() => UpdateResultDto)
  removeSubcategory(@Args('id', {type: () => Int}) id: number) {
    return this.subcategoryService.delete(id)
  }
}
