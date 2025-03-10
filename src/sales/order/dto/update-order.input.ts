import {IsOptional, IsUUID} from 'class-validator'
import {CreateOrderInput} from './create-order.input'
import {InputType, Field, PartialType, ID} from '@nestjs/graphql'

@InputType()
export class UpdateOrderInput extends PartialType(CreateOrderInput) {
  @IsUUID()
  @IsOptional()
  @Field(() => ID)
  readonly id_order: number
}
