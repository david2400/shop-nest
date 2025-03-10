import {Field, ID, InputType} from '@nestjs/graphql'
import {PartialType} from '@nestjs/mapped-types'
import {IsOptional, IsUUID} from 'class-validator'
import {CreateSubcategoryInput} from './create-subcategory.input'

@InputType()
export class UpdateSubcategoryInput extends PartialType(CreateSubcategoryInput) {
  @IsUUID()
  @IsOptional()
  @Field(() => ID)
  readonly id_subcategory: number
}
