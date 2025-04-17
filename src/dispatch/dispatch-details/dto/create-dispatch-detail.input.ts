import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {Field, InputType, Int} from '@nestjs/graphql'
import {IsNotEmpty, IsNumber} from 'class-validator'

@InputType()
export class CreateDispatchDetailInput extends BaseDto {
  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int, {description: 'Ruta de la categoria categoria'})
  dispatch_product_id: number

  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int, {description: 'Ruta de la categoria categoria'})
  product_order_id: number
}
