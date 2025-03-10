import {IsOptional, IsUUID} from 'class-validator'
import {CreateProductComboInput} from './create-product-combo.input'
import {InputType, Field, Int, PartialType} from '@nestjs/graphql'

@InputType()
export class UpdateProductComboInput extends PartialType(CreateProductComboInput) {
  @IsUUID()
  @IsOptional()
  @Field(() => Int)
  id_product_combo: number
}
