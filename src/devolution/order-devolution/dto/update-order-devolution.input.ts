import {IsOptional, IsNumber} from 'class-validator'
import {CreateOrderDevolutionInput} from './create-order-devolution.input'
import {InputType, Field, PartialType, ID} from '@nestjs/graphql'

@InputType()
export class UpdateOrderDevolutionInput extends PartialType(CreateOrderDevolutionInput) {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_order_devolution: number
}
