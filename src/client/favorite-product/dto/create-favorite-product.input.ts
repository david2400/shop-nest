import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {InputType, Int, Field} from '@nestjs/graphql'
import {IsNumber} from 'class-validator'

@InputType()
export class CreateFavoriteProductInput extends BaseDto {
  @IsNumber()
  @Field(() => Int)
  client_id: number

  @IsNumber()
  @Field(() => Int)
  product_id: number

  // @ValidateNested()
  // @IsArray()
  // @IsOptional()
  // @Field(() => Int)
  // user: User
}
