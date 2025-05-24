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
  async createOrderDevolutionDetail(
    @Args('orderDevolutionDetail')
    orderDevolutionDetail: CreateOrderDevolutionDetailInput
  ) {
    return await this.orderDevolutionDetailsService.createOrderDevolution(orderDevolutionDetail)
  }

  @Query(() => [OrderDevolutionDetail])
  async findAll() {
    return await this.orderDevolutionDetailsService.findAll()
  }

  @Query(() => OrderDevolutionDetail)
  async findOne(@Args('id', {type: () => Int}) id: number) {
    return await this.orderDevolutionDetailsService.findOne(id)
  }

  @Mutation(() => UpdateResultDto)
  async updateOrderDevolutionDetail(
    @Args('orderDevolutionDetail')
    orderDevolutionDetail: UpdateOrderDevolutionDetailInput
  ): Promise<UpdateResultDto> {
    return await this.orderDevolutionDetailsService.update(
      orderDevolutionDetail.id_order_devolution_detail,
      orderDevolutionDetail
    )
  }

  @Mutation(() => UpdateResultDto)
  async removeOrderDevolutionDetail(
    @Args('id', {type: () => Int}) id: number
  ): Promise<UpdateResultDto> {
    return await this.orderDevolutionDetailsService.deleteById(id)
  }
}
