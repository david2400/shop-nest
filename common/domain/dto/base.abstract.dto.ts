import {Field} from '@nestjs/graphql'
import {IsOptional, IsDate} from 'class-validator'

export class BaseDto {
  @IsOptional()
  @IsDate()
  @Field(() => Date, {description: 'Fecha de creacion'})
  readonly created_at: Date

  @IsOptional()
  @IsDate()
  @Field(() => Date, {description: 'Fecha de actualización'})
  readonly updated_at: Date

  @IsOptional()
  @IsDate()
  @Field(() => Date, {description: 'Fecha de eliminación'})
  readonly deleted_at: Date
}
