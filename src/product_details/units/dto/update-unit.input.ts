import {IsNumber, IsOptional} from 'class-validator'
import {CreateUnitInput} from './create-unit.input'
import {PartialType} from '@nestjs/mapped-types'
import {Field, ID} from '@nestjs/graphql'

export class UpdateUnitInput extends PartialType(CreateUnitInput) {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_unit: number
}
