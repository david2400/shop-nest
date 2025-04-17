import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {MotiveDevolutionService} from '../services/motive-devolution.service'
import {MotiveDevolution} from '../entities/motive-devolution.entity'
import {CreateMotiveDevolutionInput} from '../dto/create-motive-devolution.input'
import {UpdateMotiveDevolutionInput} from '../dto/update-motive-devolution.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => MotiveDevolution)
export class MotiveDevolutionResolver {
  constructor(private readonly motiveDevolutionService: MotiveDevolutionService) {}

  @Mutation(() => MotiveDevolution)
  createMotiveDevolution(
    @Args('motiveDevolution') createMotiveDevolutionInput: CreateMotiveDevolutionInput
  ) {
    return this.motiveDevolutionService.createMotiveDevolution(createMotiveDevolutionInput)
  }

  @Query(() => [MotiveDevolution])
  findAll() {
    return this.motiveDevolutionService.findAll()
  }

  @Query(() => MotiveDevolution)
  findOne(@Args('id', {type: () => Int}) id: number) {
    return this.motiveDevolutionService.findOne(id)
  }

  @Mutation(() => MotiveDevolution)
  updateMotiveDevolution(
    @Args('motiveDevolution') updateMotiveDevolutionInput: UpdateMotiveDevolutionInput
  ) {
    return this.motiveDevolutionService.update(
      updateMotiveDevolutionInput.id_motive_devolution,
      updateMotiveDevolutionInput
    )
  }

  @Mutation(() => UpdateResultDto)
  removeMotiveDevolution(@Args('id', {type: () => Int}) id: number) {
    return this.motiveDevolutionService.delete(id)
  }
}
