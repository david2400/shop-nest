import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {Int, Field, Float, ObjectType} from '@nestjs/graphql'
import {IsDecimal, IsInt, IsNotEmpty, IsNumber, IsOptional, ValidateNested} from 'class-validator'

@ObjectType()
export class ProductOrderInput extends BaseDto {
  @IsNotEmpty()
  @IsInt()
  @Field(() => Int)
  readonly id_product_order: number

  @IsNotEmpty()
  @IsInt()
  @Field(() => Int)
  readonly quantity: number

  @IsNotEmpty()
  @IsDecimal()
  @Field(() => Float)
  readonly discount: number

  @IsNotEmpty()
  @IsDecimal()
  @Field(() => Float)
  readonly subtotal: number

  @IsNotEmpty()
  @IsDecimal()
  @Field(() => Float)
  readonly total: number

  @ValidateNested()
  @IsNumber()
  @IsOptional()
  @Field(() => Int)
  product_id: number

  @ValidateNested()
  @IsNumber()
  @IsOptional()
  @Field(() => Int)
  order_id: number
}
