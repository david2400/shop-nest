import {IsOptional, IsUUID} from 'class-validator'
import {CreateComboInput} from './create-combo.input'
import {InputType, Field, PartialType, ID} from '@nestjs/graphql'

@InputType()
export class UpdateComboInput extends PartialType(CreateComboInput) {
  @IsUUID()
  @IsOptional()
  @Field(() => ID)
  id_combo: number
}
