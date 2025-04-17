import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {ProductFeatureService} from '../services/product_feature.service'
import {ProductFeature} from '../entities/product_feature.entity'
import {CreateProductFeatureInput} from '../dto/create-product_feature.input'
import {UpdateProductFeatureInput} from '../dto/update-product_feature.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => ProductFeature)
export class ProductFeatureResolver {
  constructor(private readonly productFeatureService: ProductFeatureService) {}

  @Mutation(() => ProductFeature)
  createProductFeature(
    @Args('createProductFeatureInput') createProductFeatureInput: CreateProductFeatureInput
  ) {
    return this.productFeatureService.createProductFeature(createProductFeatureInput)
  }

  @Query(() => [ProductFeature], {name: 'productFeature'})
  findAll() {
    return this.productFeatureService.findAll()
  }

  @Query(() => ProductFeature, {name: 'productFeature'})
  findOne(@Args('id', {type: () => Int}) id: number) {
    return this.productFeatureService.findOne(id)
  }

  @Mutation(() => ProductFeature)
  updateProductFeature(
    @Args('updateProductFeatureInput') updateProductFeatureInput: UpdateProductFeatureInput
  ) {
    return this.productFeatureService.update(
      updateProductFeatureInput.id,
      updateProductFeatureInput
    )
  }

  @Mutation(() => UpdateResultDto)
  removeProductFeature(@Args('id', {type: () => Int}) id: number) {
    return this.productFeatureService.delete(id)
  }
}
