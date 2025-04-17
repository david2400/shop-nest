import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {Field, InputType, Int} from '@nestjs/graphql'
import {IsNotEmpty, IsNumber} from 'class-validator'

@InputType()
export class CreateProductComboInput extends BaseDto {
  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int)
  quantity: number

  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int)
  product_id: number

  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int)
  combo_id: number
}
