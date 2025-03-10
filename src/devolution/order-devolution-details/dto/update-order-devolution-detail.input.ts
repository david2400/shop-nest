import {InputType, Field, PartialType, ID} from '@nestjs/graphql'
import {IsOptional, IsUUID} from 'class-validator'
import {CreateOrderDevolutionDetailInput} from './create-order-devolution-detail.input'

@InputType()
export class UpdateOrderDevolutionDetailInput extends PartialType(
  CreateOrderDevolutionDetailInput
) {
  @IsUUID()
  @IsOptional()
  @Field(() => ID)
  readonly id_order_devolution_detail: number
}
