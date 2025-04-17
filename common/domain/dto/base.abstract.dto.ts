import {HideField, InputType} from '@nestjs/graphql'
import {IsOptional, IsDate} from 'class-validator'

@InputType({isAbstract: true})
export class BaseDto {
  @IsOptional()
  @IsDate()
  @HideField()
  readonly created_at: Date

  @IsOptional()
  @IsDate()
  @HideField()
  readonly updated_at: Date

  @IsOptional()
  @IsDate()
  @HideField()
  readonly deleted_at: Date
}
