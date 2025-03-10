import {PartialType} from '@nestjs/mapped-types'
import {Field, ID, InputType} from '@nestjs/graphql'
import {IsOptional, IsUUID} from 'class-validator'
import {CreateBrandInput} from './create-brand.input'

@InputType()
export class UpdateBrandInput extends PartialType(CreateBrandInput) {
  @IsUUID()
  @IsOptional()
  @Field(() => ID)
  readonly id_brand: number
}
