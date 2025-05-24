import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {ProductOrderService} from '../services/product-order.service'
import {ProductOrder} from '../entities/product-order.entity'
// import {CreateProductOrderInput} from '../dto/create-product-order.input'
import {UpdateProductOrderInput} from '../dto/update-product-order.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {ProductOrderInput} from '../dto/product-order.input'

@Resolver(() => ProductOrder)
export class ProductOrderResolver {
  constructor(private readonly productOrderService: ProductOrderService) {}

  // @Mutation(() => ProductOrderInput)
  // createProductOrder(
  //   @Args('createProductOrderInput') createProductOrderInput: CreateProductOrderInput
  // ) {
  //   return await this.productOrderService.creacte(createProductOrderInput)
  // }

  @Query(() => [ProductOrderInput])
  async findAllProductOrder(): Promise<ProductOrderInput[]> {
    return await this.productOrderService.findAll()
  }

  @Query(() => ProductOrderInput)
  async findOneProductOrder(@Args('id', {type: () => Int}) id: number): Promise<ProductOrderInput> {
    return await this.productOrderService.findOne(id)
  }

  @Mutation(() => UpdateResultDto)
  async updateProductOrder(
    @Args('productOrder') updateProductOrderInput: UpdateProductOrderInput
  ): Promise<UpdateResultDto> {
    return await this.productOrderService.update(
      updateProductOrderInput.id_product_order,
      updateProductOrderInput
    )
  }

  @Mutation(() => UpdateResultDto)
  async removeProductOrder(@Args('id', {type: () => Int}) id: number): Promise<UpdateResultDto> {
    return await this.productOrderService.deleteById(id)
  }
}
