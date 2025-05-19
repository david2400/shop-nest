import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {Field, ID, Int, ObjectType} from '@nestjs/graphql'
import {IsNotEmpty, IsNumber, IsOptional} from 'class-validator'

@ObjectType()
export class DispatchDetailInput extends BaseDto {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_dispatch_detail: number

  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int, {description: 'Ruta de la categoria categoria'})
  dispatch_product_id: number

  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int, {description: 'Ruta de la categoria categoria'})
  product_order_id: number
}
