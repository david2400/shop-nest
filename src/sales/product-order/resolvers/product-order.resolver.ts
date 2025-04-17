import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {ProductOrderService} from '../services/product-order.service'
import {ProductOrder} from '../entities/product-order.entity'
// import {CreateProductOrderInput} from '../dto/create-product-order.input'
import {UpdateProductOrderInput} from '../dto/update-product-order.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => ProductOrder)
export class ProductOrderResolver {
  constructor(private readonly productOrderService: ProductOrderService) {}

  // @Mutation(() => ProductOrder)
  // createProductOrder(
  //   @Args('createProductOrderInput') createProductOrderInput: CreateProductOrderInput
  // ) {
  //   return this.productOrderService.creacte(createProductOrderInput)
  // }

  @Query(() => [ProductOrder])
  findAllProductOrder() {
    return this.productOrderService.findAll()
  }

  @Query(() => ProductOrder)
  findOneProductOrder(@Args('id', {type: () => Int}) id: number) {
    return this.productOrderService.findOne(id)
  }

  @Mutation(() => ProductOrder)
  updateProductOrder(@Args('productOrder') updateProductOrderInput: UpdateProductOrderInput) {
    return this.productOrderService.update(
      updateProductOrderInput.id_product_order,
      updateProductOrderInput
    )
  }

  @Mutation(() => UpdateResultDto)
  removeProductOrder(@Args('id', {type: () => Int}) id: number) {
    return this.productOrderService.delete(id)
  }
}
