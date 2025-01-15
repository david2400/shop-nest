import {Optional} from '@nestjs/common'
import {InputType, Int, Field} from '@nestjs/graphql'
import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {IsNotEmpty, IsNumber} from 'class-validator'

@InputType()
export class CreateOrderDevolutionInput extends BaseDto {
  @IsNumber()
  @Field(() => Int)
  product_id: number

  @IsNumber()
  @Optional()
  @Field(() => Int)
  motive_devolution_id: number

  @IsNotEmpty()
  state: string
}
