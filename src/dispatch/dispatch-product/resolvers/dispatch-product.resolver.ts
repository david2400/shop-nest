import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {DispatchProduct} from '../entities/dispatch-product.entity'
import {CreateDispatchProductInput} from '../dto/create-dispatch-product.input'
import {UpdateDispatchProductInput} from '../dto/update-dispatch-product.input'
import {DispatchProductService} from '../services/dispatch-product.service'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => DispatchProduct)
export class DispatchProductResolver {
  constructor(private readonly dispatchProductService: DispatchProductService) {}

  @Mutation(() => DispatchProduct)
  createDispatchProduct(
    @Args('dispatchProduct') createDispatchProduct: CreateDispatchProductInput
  ) {
    return this.dispatchProductService.createDispatchProduct(createDispatchProduct)
  }

  @Query(() => [DispatchProduct])
  findAllDispatchProduct() {
    return this.dispatchProductService.findAll()
  }

  @Query(() => DispatchProduct)
  findOneDispatchProduct(@Args('id', {type: () => Int}) id: number) {
    return this.dispatchProductService.findOne(id)
  }

  @Mutation(() => DispatchProduct)
  updateDispatchProduct(
    @Args('dispatchProduct') updateDispatchProduct: UpdateDispatchProductInput
  ) {
    return this.dispatchProductService.update(
      updateDispatchProduct.id_dispatch_product,
      updateDispatchProduct
    )
  }

  @Mutation(() => UpdateResultDto)
  removeDispatchProduct(@Args('id', {type: () => Int}) id: number) {
    return this.dispatchProductService.delete(id)
  }
}
