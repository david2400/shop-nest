import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {OrderDevolutionService} from '../services/order-devolution.service'
import {OrderDevolution} from '../entities/order-devolution.entity'
import {CreateOrderDevolutionInput} from '../dto/create-order-devolution.input'
import {UpdateOrderDevolutionInput} from '../dto/update-order-devolution.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => OrderDevolution)
export class OrderDevolutionResolver {
  constructor(private readonly devolutionService: OrderDevolutionService) {}

  @Mutation(() => OrderDevolution)
  createOrderDevolution(
    @Args('devolution') createOrderDevolutionInput: CreateOrderDevolutionInput
  ) {
    return this.devolutionService.createOrderDevolution(createOrderDevolutionInput)
  }

  @Query(() => [OrderDevolution])
  findAllOrderDevolution() {
    return this.devolutionService.findAll()
  }

  @Query(() => OrderDevolution)
  findOneOrderDevolution(@Args('id', {type: () => Int}) id: number) {
    return this.devolutionService.findOne(id)
  }

  @Mutation(() => OrderDevolution)
  updateOrderDevolution(
    @Args('devolution') updateOrderDevolutionInput: UpdateOrderDevolutionInput
  ) {
    return this.devolutionService.update(
      updateOrderDevolutionInput.id_order_devolution,
      updateOrderDevolutionInput
    )
  }

  @Mutation(() => UpdateResultDto)
  removeOrderDevolution(@Args('id', {type: () => Int}) id: number) {
    return this.devolutionService.delete(id)
  }
}
