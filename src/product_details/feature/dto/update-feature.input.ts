import {Field, ID} from '@nestjs/graphql'
import {PartialType} from '@nestjs/mapped-types'
import {IsOptional, IsNumber} from 'class-validator'
import {CreateFeatureInput} from './create-feature.input'

export class UpdateFeatureInput extends PartialType(CreateFeatureInput) {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_feature: number
}
