import {Optional} from '@nestjs/common'
import {InputType, Int, Field} from '@nestjs/graphql'
import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {IsNotEmpty, IsNumber, IsOptional, IsString} from 'class-validator'

@InputType()
export class CreateOrderDevolutionInput extends BaseDto {
  @IsString()
  @IsOptional()
  observation: string

  @IsNotEmpty()
  state: string

  @IsNumber()
  @Optional()
  @Field(() => Int)
  motive_devolution_id: number

  @IsNumber()
  @Field(() => Int)
  order_id: number
}
