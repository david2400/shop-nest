import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {DispatchDetailsService} from '../services/dispatch-details.service'
import {DispatchDetail} from '../entities/dispatch-detail.entity'
import {CreateDispatchDetailInput} from '../dto/create-dispatch-detail.input'
import {UpdateDispatchDetailInput} from '../dto/update-dispatch-detail.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => DispatchDetail)
export class DispatchDetailsResolver {
  constructor(private readonly dispatchDetailsService: DispatchDetailsService) {}

  @Mutation(() => DispatchDetail)
  createDispatchDetail(
    @Args('dispatchsDetail') createDispatchDetailInput: CreateDispatchDetailInput
  ) {
    return this.dispatchDetailsService.createDispatchDetail(createDispatchDetailInput)
  }

  @Query(() => [DispatchDetail])
  findAllDispatchDetail() {
    return this.dispatchDetailsService.findAll()
  }

  @Query(() => DispatchDetail)
  findOneDispatchDetail(@Args('id', {type: () => Int}) id: number) {
    return this.dispatchDetailsService.findOne(id)
  }

  @Mutation(() => DispatchDetail)
  updateDispatchDetail(
    @Args('dispatchsDetail') updateDispatchDetailInput: UpdateDispatchDetailInput
  ) {
    return this.dispatchDetailsService.update(
      updateDispatchDetailInput.id_dispatch_detail,
      updateDispatchDetailInput
    )
  }

  @Mutation(() => UpdateResultDto)
  removeDispatchDetail(@Args('id', {type: () => Int}) id: number) {
    return this.dispatchDetailsService.delete(id)
  }
}
