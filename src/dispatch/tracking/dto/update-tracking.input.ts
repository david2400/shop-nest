import {InputType, Field, PartialType, ID} from '@nestjs/graphql'
import {IsOptional, IsNumber} from 'class-validator'
import {CreateTrackingInput} from '@modules/dispatch/tracking/dto/create-tracking.input'

@InputType()
export class UpdateTrackingInput extends PartialType(CreateTrackingInput) {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_trancking: number
}
