import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {InputType, Int, Field} from '@nestjs/graphql'
import {IsDecimal, IsNotEmpty, IsNumberString} from 'class-validator'

@InputType()
export class CreateOrderInput extends BaseDto {
  @IsNumberString()
  @Field(() => Int)
  complementary_order: string

  @IsNotEmpty()
  state: string

  @IsDecimal()
  total: number
}
