import {CreateProductFeatureInput} from './create-product_feature.input'
import {InputType, Field, Int, PartialType} from '@nestjs/graphql'

@InputType()
export class UpdateProductFeatureInput extends PartialType(CreateProductFeatureInput) {
  @Field(() => Int)
  id: number
}
