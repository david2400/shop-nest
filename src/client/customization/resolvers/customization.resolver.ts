import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {CustomizationService} from '../services/customization.service'
import {Customization} from '../entities/customization.entity'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {CustomizationInput} from '../dto/customization.input'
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

  @Query(() => [CustomizationInput])
  async findAllCustomization(): Promise<CustomizationInput[]> {
    return await this.customizationService.findAll()
  }

  @Query(() => CustomizationInput)
  async findOneCustomization(
    @Args('id', {type: () => Int}) id: number
  ): Promise<CustomizationInput> {
    return await this.customizationService.findOne(id)
  }

  // @Mutation(() => CustomizationInput)
  //async updateCustomization(
  //   @Args('updateCustomizationInput') updateCustomizationInput: UpdateCustomizationInput
  // ) {
  //   return await this.customizationService.update(updateCustomizationInput.id, updateCustomizationInput)
  // }

  @Mutation(() => UpdateResultDto)
  async removeCustomization(@Args('id', {type: () => Int}) id: number): Promise<UpdateResultDto> {
    return await this.customizationService.deleteById(id)
  }
}
