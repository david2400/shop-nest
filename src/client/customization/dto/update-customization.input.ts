import {IsOptional, IsNumber} from 'class-validator'
import {CreateCustomizationInput} from './create-customization.input'
import {InputType, Field, PartialType, ID} from '@nestjs/graphql'

@InputType()
export class UpdateCustomizationInput extends PartialType(CreateCustomizationInput) {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_customization: number
}
