import {InputType, Field, PartialType, ID} from '@nestjs/graphql'
import {IsOptional, IsUUID} from 'class-validator'
import {CreateCategoryInput} from './create-category.input'

@InputType()
export class UpdateCategoryInput extends PartialType(CreateCategoryInput) {
  @IsUUID()
  @IsOptional()
  @Field(() => ID)
  readonly id_category: number
}
