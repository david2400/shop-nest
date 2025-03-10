import {InputType, Field, PartialType, ID} from '@nestjs/graphql'
import {IsOptional, IsUUID} from 'class-validator'
import {CreatePaymentTypeInput} from './create-payment-type.input'

@InputType()
export class UpdatePaymentTypeInput extends PartialType(CreatePaymentTypeInput) {
  @IsUUID()
  @IsOptional()
  @Field(() => ID)
  readonly id_payment_type: number
}
