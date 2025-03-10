import {InputType, Field, PartialType, ID} from '@nestjs/graphql'
import {IsOptional, IsUUID} from 'class-validator'
import {CreateDispatchProductInput} from './create-dispatch-product.input'

@InputType()
export class UpdateDispatchProductInput extends PartialType(CreateDispatchProductInput) {
  @IsUUID()
  @IsOptional()
  @Field(() => ID)
  readonly id_dispatch_product: number
}
