import {InputType, Field, PartialType, ID} from '@nestjs/graphql'
import {IsOptional, IsNumber} from 'class-validator'
import {CreatePaymentTypeInput} from './create-payment-type.input'

@InputType()
export class UpdatePaymentTypeInput extends PartialType(CreatePaymentTypeInput) {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_payment_type: number
}
