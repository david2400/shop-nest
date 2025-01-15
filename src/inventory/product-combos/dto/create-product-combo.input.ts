import {Field, InputType, Int} from '@nestjs/graphql'
import {IsNotEmpty, IsNumber} from 'class-validator'

@InputType()
export class CreateProductComboInput {
  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int)
  quantity: number

  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int)
  combo_id: number

  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int)
  product_id: number
}
