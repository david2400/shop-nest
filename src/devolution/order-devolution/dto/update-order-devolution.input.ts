import {IsOptional, IsUUID} from 'class-validator'
import {CreateOrderDevolutionInput} from './create-order-devolution.input'
import {InputType, Field, PartialType, ID} from '@nestjs/graphql'

@InputType()
export class UpdateOrderDevolutionInput extends PartialType(CreateOrderDevolutionInput) {
  @IsUUID()
  @IsOptional()
  @Field(() => ID)
  readonly id_order_devolution: number
}
