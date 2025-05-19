import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {Field, ID, Int, ObjectType} from '@nestjs/graphql'
import {IsNotEmpty, IsNumber, IsOptional} from 'class-validator'

@ObjectType()
export class ProductComboInput extends BaseDto {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  id_product_combo: number

  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int)
  quantity: number

  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int)
  product_id: number

  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int)
  combo_id: number
}
