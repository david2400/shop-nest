import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {Int, Field, ObjectType} from '@nestjs/graphql'
import {IsNumber, IsOptional} from 'class-validator'

@ObjectType()
export class FavoriteProductInput extends BaseDto {
  @IsNumber()
  @IsOptional()
  @Field(() => Int)
  readonly id_favorite_product: number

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
