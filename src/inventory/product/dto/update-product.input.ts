import {IsOptional, IsUUID} from 'class-validator'
import {CreateProductInput} from './create-product.input'
import {InputType, Field, PartialType, ID} from '@nestjs/graphql'

@InputType()
export class UpdateProductInput extends PartialType(CreateProductInput) {
  @IsUUID()
  @IsOptional()
  @Field(() => ID)
  id_product: number
}
