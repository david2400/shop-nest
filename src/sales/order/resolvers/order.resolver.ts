import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {OrderService} from '../services/order.service'
import {Order} from '../entities/order.entity'
import {CreateOrderInput} from '../dto/create-order.input'
import {UpdateOrderInput} from '../dto/update-order.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => Order)
export class OrderResolver {
  constructor(private readonly orderService: OrderService) {}

  @Mutation(() => Order)
  createOrder(@Args('order') createOrderInput: CreateOrderInput) {
    return this.orderService.createOrder(createOrderInput)
  }

  @Query(() => [Order])
  findAllOrder() {
    return this.orderService.findAll()
  }

  @Query(() => Order)
  findOneOrder(@Args('id', {type: () => Int}) id: number) {
    return this.orderService.findOne(id)
  }

  @Mutation(() => Order)
  updateOrder(@Args('order') updateOrderInput: UpdateOrderInput) {
    return this.orderService.update(updateOrderInput.id_order, updateOrderInput)
  }

  @Mutation(() => UpdateResultDto)
  removeOrder(@Args('id', {type: () => Int}) id: number) {
    return this.orderService.delete(id)
  }
}
