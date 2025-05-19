import {Int, Field, Float, ObjectType, ID} from '@nestjs/graphql'
import {DeepPartial} from 'typeorm'
import {IsArray, IsDecimal, IsNotEmpty, IsNumber, IsOptional} from 'class-validator'
import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {ProductInput} from '@/src/inventory/product/dto/product.input'

@ObjectType()
export class CustomizationInput extends BaseDto {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_customization: number

  @IsNotEmpty()
  @IsDecimal()
  @Field(() => Float)
  readonly subtotal: number

  @IsNotEmpty()
  @IsDecimal()
  @Field(() => Float)
  readonly total: number

  @IsNotEmpty()
  @IsDecimal()
  @Field(() => Float)
  readonly discount: number

  @IsNotEmpty()
  @IsNumber()
  @Field(() => Int)
  client_id: number

  @IsOptional()
  @IsArray()
  customization_product: DeepPartial<ProductInput[]>
}
