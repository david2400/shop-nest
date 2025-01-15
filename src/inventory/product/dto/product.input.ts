import {InputType, PartialType} from '@nestjs/graphql'
import {DeepPartial} from 'typeorm'
import {IsArray, IsOptional, ValidateNested} from 'class-validator'
import {UpdateProductInput} from './update-product.input'
import {FavoriteProduct} from '@modules/client/favorite-product/entities/favorite-product.entity'
import {UpdateProductOrderInput} from '@/src/sales/product-order/dto/update-product-order.input'

@InputType()
export class ProductInput extends PartialType(UpdateProductInput) {
  @ValidateNested()
  @IsArray()
  @IsOptional()
  product_order?: DeepPartial<UpdateProductOrderInput[]>

  @ValidateNested()
  @IsArray()
  @IsOptional()
  favorite_user?: DeepPartial<FavoriteProduct[]>
}
