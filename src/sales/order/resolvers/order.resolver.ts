import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {OrderService} from '../services/order.service'
import {Order} from '../entities/order.entity'
import {CreateOrderInput} from '../dto/create-order.input'
import {UpdateOrderInput} from '../dto/update-order.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {OrderInput} from '../dto/order.input'

@Resolver(() => Order)
export class OrderResolver {
  constructor(private readonly orderService: OrderService) {}

  @Mutation(() => OrderInput)
  async createOrder(@Args('order') createOrderInput: CreateOrderInput): Promise<OrderInput> {
    return await this.orderService.createOrder(createOrderInput)
  }

  @Query(() => [OrderInput])
  async findAllOrder(): Promise<OrderInput[]> {
    return await this.orderService.findAll()
  }

  @Query(() => OrderInput)
  async findOneOrder(@Args('id', {type: () => Int}) id: number): Promise<OrderInput> {
    return await this.orderService.findOne(id)
  }

  @Mutation(() => UpdateResultDto)
  async updateOrder(@Args('order') updateOrderInput: UpdateOrderInput): Promise<UpdateResultDto> {
    return await this.orderService.update(updateOrderInput.id_order, updateOrderInput)
  }

  @Mutation(() => UpdateResultDto)
  async removeOrder(@Args('id', {type: () => Int}) id: number): Promise<UpdateResultDto> {
    return await this.orderService.deleteById(id)
  }
}
