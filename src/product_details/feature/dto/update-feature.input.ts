import {Field, ID} from '@nestjs/graphql'
import {PartialType} from '@nestjs/mapped-types'
import {IsOptional, IsUUID} from 'class-validator'
import {CreateFeatureInput} from './create-feature.input'

export class UpdateFeatureInput extends PartialType(CreateFeatureInput) {
  @IsUUID()
  @IsOptional()
  @Field(() => ID)
  readonly id_feature: number
}
