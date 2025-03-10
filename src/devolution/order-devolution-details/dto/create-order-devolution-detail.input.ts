import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {Field, InputType, Int} from '@nestjs/graphql'
import {IsNumber} from 'class-validator'

@InputType()
export class CreateOrderDevolutionDetailInput extends BaseDto {
  @IsNumber()
  @Field(() => Int)
  order_devolution_id: number

  @IsNumber()
  @Field(() => Int)
  product_order_id: number
}
