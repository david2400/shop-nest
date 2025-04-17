import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {CustomizationService} from '../services/customization.service'
import {Customization} from '../entities/customization.entity'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
// import {CreateCustomizationInput} from '../dto/create-customization.input'
// import {UpdateCustomizationInput} from '../dto/update-customization.input'

@Resolver(() => Customization)
export class CustomizationResolver {
  constructor(private readonly customizationService: CustomizationService) {}

  // @Mutation(() => Customization)
  // createCustomization(
  //   @Args('createCustomizationInput') createCustomizationInput: CreateCustomizationInput
  // ) {
  //   return this.customizationService.create(createCustomizationInput)
  // }

  @Query(() => [Customization])
  findAllCustomization() {
    return this.customizationService.findAll()
  }

  @Query(() => Customization)
  findOneCustomization(@Args('id', {type: () => Int}) id: number) {
    return this.customizationService.findOne(id)
  }

  // @Mutation(() => Customization)
  // updateCustomization(
  //   @Args('updateCustomizationInput') updateCustomizationInput: UpdateCustomizationInput
  // ) {
  //   return this.customizationService.update(updateCustomizationInput.id, updateCustomizationInput)
  // }

  @Mutation(() => UpdateResultDto)
  removeCustomization(@Args('id', {type: () => Int}) id: number) {
    return this.customizationService.delete(id)
  }
}
