import {IsOptional, IsNumber} from 'class-validator'
import {CreateFavoriteProductInput} from './create-favorite-product.input'
import {InputType, Field, PartialType, ID} from '@nestjs/graphql'

@InputType()
export class UpdateFavoriteProductInput extends PartialType(CreateFavoriteProductInput) {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_favorite_product: number
}
