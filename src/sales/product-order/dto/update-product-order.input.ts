import {InputType, Field, Int, PartialType} from '@nestjs/graphql'
import {IsInt, IsNotEmpty} from 'class-validator'
import {CreateProductOrderInput} from './create-product-order.input'

@InputType()
export class UpdateProductOrderInput extends PartialType(CreateProductOrderInput) {
  @IsNotEmpty()
  @IsInt()
  @Field(() => Int)
  readonly id_product_order: number
}
