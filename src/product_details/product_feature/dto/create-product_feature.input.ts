import {InputType, Int, Field, Float} from '@nestjs/graphql'
import {IsInt, IsNumber, Min} from 'class-validator'

@InputType()
export class CreateProductFeatureInput {
  @IsNumber()
  @IsInt()
  @Min(1)
  @Field(() => Int, {description: 'ID del producto'})
  product_id: number

  @IsNumber()
  @IsInt()
  @Min(1)
  @Field(() => Int, {description: 'ID de la caractaristica'})
  feature_id: number

  @IsNumber()
  @Min(1)
  @Field(() => Float, {description: 'Valor de la caracteristica'})
  value: number
}
