import {IsOptional, IsNumber} from 'class-validator'
import {CreateProductComboInput} from './create-product-combo.input'
import {InputType, Field, Int, PartialType} from '@nestjs/graphql'

@InputType()
export class UpdateProductComboInput extends PartialType(CreateProductComboInput) {
  @IsNumber()
  @IsOptional()
  @Field(() => Int)
  id_product_combo: number
}
