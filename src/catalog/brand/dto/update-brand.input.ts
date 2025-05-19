import {Field, InputType, Int} from '@nestjs/graphql'
import {IsNumber, IsOptional} from 'class-validator'
import {CreateBrandInput} from './create-brand.input'

@InputType()
export class UpdateBrandInput extends CreateBrandInput {
  @IsNumber()
  @IsOptional()
  @Field(() => Int)
  readonly id_brand: number
}
