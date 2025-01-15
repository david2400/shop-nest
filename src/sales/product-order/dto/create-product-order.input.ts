import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {InputType, Int, Field, Float} from '@nestjs/graphql'
import {IsDecimal, IsInt, IsNotEmpty, IsNumber, IsOptional, ValidateNested} from 'class-validator'

@InputType()
export class CreateProductOrderInput extends BaseDto {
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
