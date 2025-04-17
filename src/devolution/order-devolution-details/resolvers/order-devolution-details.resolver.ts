import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {OrderDevolutionDetailsService} from '../services/order-devolution-details.service'
import {OrderDevolutionDetail} from '../entities/order-devolution-detail.entity'
import {CreateOrderDevolutionDetailInput} from '../dto/create-order-devolution-detail.input'
import {UpdateOrderDevolutionDetailInput} from '../dto/update-order-devolution-detail.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => OrderDevolutionDetail)
export class OrderDevolutionDetailsResolver {
  constructor(private readonly orderDevolutionDetailsService: OrderDevolutionDetailsService) {}

  @Mutation(() => OrderDevolutionDetail)
  createOrderDevolutionDetail(
    @Args('orderDevolutionDetail')
    orderDevolutionDetail: CreateOrderDevolutionDetailInput
  ) {
    return this.orderDevolutionDetailsService.createOrderDevolution(orderDevolutionDetail)
  }

  @Query(() => [OrderDevolutionDetail])
  findAll() {
    return this.orderDevolutionDetailsService.findAll()
  }

  @Query(() => OrderDevolutionDetail)
  findOne(@Args('id', {type: () => Int}) id: number) {
    return this.orderDevolutionDetailsService.findOne(id)
  }

  @Mutation(() => OrderDevolutionDetail)
  updateOrderDevolutionDetail(
    @Args('orderDevolutionDetail')
    orderDevolutionDetail: UpdateOrderDevolutionDetailInput
  ) {
    return this.orderDevolutionDetailsService.update(
      orderDevolutionDetail.id_order_devolution_detail,
      orderDevolutionDetail
    )
  }

  @Mutation(() => UpdateResultDto)
  removeOrderDevolutionDetail(@Args('id', {type: () => Int}) id: number) {
    return this.orderDevolutionDetailsService.delete(id)
  }
}
