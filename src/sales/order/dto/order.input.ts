import {InputType, PartialType} from '@nestjs/graphql'
import {DeepPartial} from 'typeorm'
import {IsArray, IsOptional, ValidateNested} from 'class-validator'
import {UpdateOrderInput} from './update-order.input'
import {UpdateProductComboInput} from '@/src/inventory/product-combos/dto/update-product-combo.input'

@InputType()
export class OrderInput extends PartialType(UpdateOrderInput) {
  @ValidateNested()
  @IsArray()
  @IsOptional()
  producto_order?: DeepPartial<UpdateProductComboInput[]>
}
