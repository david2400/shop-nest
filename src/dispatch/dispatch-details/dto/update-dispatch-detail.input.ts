import {InputType, Field, PartialType, ID} from '@nestjs/graphql'
import {IsOptional, IsNumber} from 'class-validator'
import {CreateDispatchDetailInput} from './create-dispatch-detail.input'

@InputType()
export class UpdateDispatchDetailInput extends PartialType(CreateDispatchDetailInput) {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_dispatch_detail: number
}
