import {Field, ID, InputType} from '@nestjs/graphql'
import {PartialType} from '@nestjs/mapped-types'
import {IsOptional, IsNumber} from 'class-validator'
import {CreateSubcategoryInput} from './create-subcategory.input'

@InputType()
export class UpdateSubcategoryInput extends PartialType(CreateSubcategoryInput) {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_subcategory: number
}
