import {IsOptional, IsUUID} from 'class-validator'
import {CreateMotiveDevolutionInput} from './create-motive-devolution.input'
import {InputType, Field, PartialType, ID} from '@nestjs/graphql'

@InputType()
export class UpdateMotiveDevolutionInput extends PartialType(CreateMotiveDevolutionInput) {
  @IsUUID()
  @IsOptional()
  @Field(() => ID)
  readonly id_motive_devolution: number
}
