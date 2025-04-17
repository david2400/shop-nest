import {IsOptional, IsNumber} from 'class-validator'
import {CreateComboInput} from './create-combo.input'
import {InputType, Field, PartialType, ID} from '@nestjs/graphql'

@InputType()
export class UpdateComboInput extends PartialType(CreateComboInput) {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  id_combo: number
}
