import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {DispatchProduct} from '../entities/dispatch-product.entity'
import {CreateDispatchProductInput} from '../dto/create-dispatch-product.input'
import {UpdateDispatchProductInput} from '../dto/update-dispatch-product.input'
import {DispatchProductService} from '../services/dispatch-product.service'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {DispatchProductInput} from '../dto/dispatch-product.input'

@Resolver(() => DispatchProduct)
export class DispatchProductResolver {
  constructor(private readonly dispatchProductService: DispatchProductService) {}

  @Mutation(() => DispatchProductInput)
  async createDispatchProduct(
    @Args('dispatchProduct') createDispatchProduct: CreateDispatchProductInput
  ): Promise<DispatchProductInput> {
    return await this.dispatchProductService.createDispatchProduct(createDispatchProduct)
  }

  @Query(() => [DispatchProductInput])
  async findAllDispatchProduct(): Promise<DispatchProductInput[]> {
    return await this.dispatchProductService.findAll()
  }

  @Query(() => DispatchProductInput)
  async findOneDispatchProduct(
    @Args('id', {type: () => Int}) id: number
  ): Promise<DispatchProductInput> {
    return await this.dispatchProductService.findOne(id)
  }

  @Mutation(() => UpdateResultDto)
  async updateDispatchProduct(
    @Args('dispatchProduct') updateDispatchProduct: UpdateDispatchProductInput
  ): Promise<UpdateResultDto> {
    return await this.dispatchProductService.update(
      updateDispatchProduct.id_dispatch_product,
      updateDispatchProduct
    )
  }

  @Mutation(() => UpdateResultDto)
  async removeDispatchProduct(@Args('id', {type: () => Int}) id: number): Promise<UpdateResultDto> {
    return await this.dispatchProductService.deleteById(id)
  }
}
