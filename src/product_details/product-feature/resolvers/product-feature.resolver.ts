import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {ProductFeatureService} from '../services/product-feature.service'
import {ProductFeature} from '../entities/product-feature.entity'
import {CreateProductFeatureInput} from '../dto/create-product_feature.input'
import {UpdateProductFeatureInput} from '../dto/update-product_feature.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => ProductFeature)
export class ProductFeatureResolver {
  constructor(private readonly productFeatureService: ProductFeatureService) {}

  @Mutation(() => ProductFeature)
  async createProductFeature(
    @Args('productFeature') createProductFeatureInput: CreateProductFeatureInput
  ) {
    return await this.productFeatureService.createProductFeature(createProductFeatureInput)
  }

  @Query(() => [ProductFeature])
  async findAllProductFeature() {
    return await this.productFeatureService.findAll()
  }

  @Query(() => ProductFeature)
  async findOneProductFeature(@Args('id', {type: () => Int}) id: number) {
    return await this.productFeatureService.findOne(id)
  }

  @Mutation(() => UpdateResultDto)
  async updateProductFeature(
    @Args('productFeature') updateProductFeatureInput: UpdateProductFeatureInput
  ): Promise<UpdateResultDto> {
    return await this.productFeatureService.update(
      updateProductFeatureInput.id,
      updateProductFeatureInput
    )
  }

  @Mutation(() => UpdateResultDto)
  async removeProductFeature(@Args('id', {type: () => Int}) id: number): Promise<UpdateResultDto> {
    return await this.productFeatureService.deleteById(id)
  }
}
