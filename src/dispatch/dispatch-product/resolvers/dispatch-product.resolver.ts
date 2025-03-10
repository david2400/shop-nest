import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {DispatchProduct} from '../entities/dispatch-product.entity'
import {CreateDispatchProductInput} from '../dto/create-dispatch-product.input'
import {UpdateDispatchProductInput} from '../dto/update-dispatch-product.input'
import {DispatchProductService} from '../services/dispatch-product.service'

@Resolver(() => DispatchProduct)
export class DispatchProductResolver {
  constructor(private readonly dispatchProductService: DispatchProductService) {}

  @Mutation(() => DispatchProduct)
  createDispatchProduct(
    @Args('dispatchProduct') createDispatchProductInput: CreateDispatchProductInput
  ) {
    return this.dispatchProductService.createDispatchProduct(createDispatchProductInput)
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
    @Args('dispatchProduct') updateDispatchProductInput: UpdateDispatchProductInput
  ) {
    return this.dispatchProductService.update(
      updateDispatchProductInput.id_dispatch_product,
      updateDispatchProductInput
    )
  }

  @Mutation(() => DispatchProduct)
  removeDispatchProduct(@Args('id', {type: () => Int}) id: number) {
    return this.dispatchProductService.delete(id)
  }
}
