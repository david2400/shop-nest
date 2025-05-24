import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {DispatchDetailsService} from '../services/dispatch-details.service'
import {DispatchDetail} from '../entities/dispatch-detail.entity'
import {CreateDispatchDetailInput} from '../dto/create-dispatch-detail.input'
import {UpdateDispatchDetailInput} from '../dto/update-dispatch-detail.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {DispatchDetailInput} from '../dto/dispatch-detail.input'

@Resolver(() => DispatchDetail)
export class DispatchDetailsResolver {
  constructor(private readonly dispatchDetailsService: DispatchDetailsService) {}

  @Mutation(() => DispatchDetailInput)
  async createDispatchDetail(
    @Args('dispatchsDetail') createDispatchDetailInput: CreateDispatchDetailInput
  ): Promise<DispatchDetailInput> {
    return await this.dispatchDetailsService.createDispatchDetail(createDispatchDetailInput)
  }

  @Query(() => [DispatchDetailInput])
  async findAllDispatchDetail(): Promise<DispatchDetailInput[]> {
    return await this.dispatchDetailsService.findAll()
  }

  @Query(() => DispatchDetailInput)
  async findOneDispatchDetail(
    @Args('id', {type: () => Int}) id: number
  ): Promise<DispatchDetailInput> {
    return await this.dispatchDetailsService.findOne(id)
  }

  @Mutation(() => UpdateResultDto)
  async updateDispatchDetail(
    @Args('dispatchsDetail') updateDispatchDetailInput: UpdateDispatchDetailInput
  ): Promise<UpdateResultDto> {
    return await this.dispatchDetailsService.update(
      updateDispatchDetailInput.id_dispatch_detail,
      updateDispatchDetailInput
    )
  }

  @Mutation(() => UpdateResultDto)
  async removeDispatchDetail(@Args('id', {type: () => Int}) id: number): Promise<UpdateResultDto> {
    return await this.dispatchDetailsService.deleteById(id)
  }
}
