import {PartialType} from '@nestjs/mapped-types'
import {Field, ID, InputType} from '@nestjs/graphql'
import {IsNumber, IsOptional} from 'class-validator'
import {CreateBrandInput} from './create-brand.input'

@InputType()
export class UpdateBrandInput extends PartialType(CreateBrandInput) {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_brand: number
}
