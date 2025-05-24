import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {OrderDevolutionService} from '../services/order-devolution.service'
import {OrderDevolution} from '../entities/order-devolution.entity'
import {CreateOrderDevolutionInput} from '../dto/create-order-devolution.input'
import {UpdateOrderDevolutionInput} from '../dto/update-order-devolution.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {OrderDevolutionInput} from '../dto/order-devolution.input'

@Resolver(() => OrderDevolution)
export class OrderDevolutionResolver {
  constructor(private readonly devolutionService: OrderDevolutionService) {}

  @Mutation(() => OrderDevolutionInput)
  async createOrderDevolution(
    @Args('devolution') createOrderDevolutionInput: CreateOrderDevolutionInput
  ): Promise<OrderDevolutionInput> {
    return await this.devolutionService.createOrderDevolution(createOrderDevolutionInput)
  }

  @Query(() => [OrderDevolutionInput])
  async findAllOrderDevolution(): Promise<OrderDevolutionInput[]> {
    return await this.devolutionService.findAll()
  }

  @Query(() => OrderDevolutionInput)
  async findOneOrderDevolution(
    @Args('id', {type: () => Int}) id: number
  ): Promise<OrderDevolutionInput> {
    return await this.devolutionService.findOne(id)
  }

  @Mutation(() => UpdateResultDto)
  async updateOrderDevolution(
    @Args('devolution') updateOrderDevolutionInput: UpdateOrderDevolutionInput
  ): Promise<UpdateResultDto> {
    return await this.devolutionService.update(
      updateOrderDevolutionInput.id_order_devolution,
      updateOrderDevolutionInput
    )
  }

  @Mutation(() => UpdateResultDto)
  async removeOrderDevolution(@Args('id', {type: () => Int}) id: number): Promise<UpdateResultDto> {
    return await this.devolutionService.deleteById(id)
  }
}
