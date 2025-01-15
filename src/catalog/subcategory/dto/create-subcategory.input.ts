import {Field, InputType, Int} from '@nestjs/graphql'
import {IsNotEmpty, IsNumber, IsString} from 'class-validator'
import {BaseDto} from '@/common/domain/dto/base.abstract.dto'

@InputType()
export class CreateSubcategoryInput extends BaseDto {
  @IsNotEmpty()
  @IsString()
  @Field(() => String)
  name: string

  @IsNotEmpty()
  @IsString()
  @Field(() => String)
  slug: string

  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int)
  category_id: number
}
