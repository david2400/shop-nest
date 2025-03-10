import {InputType, Field, PartialType, ID} from '@nestjs/graphql'
import {IsOptional, IsUUID} from 'class-validator'
import {CreateTrackingInput} from '@modules/dispatch/tracking/dto/create-tracking.input'

@InputType()
export class UpdateTrackingInput extends PartialType(CreateTrackingInput) {
  @IsUUID()
  @IsOptional()
  @Field(() => ID)
  readonly id_trancking: number
}
