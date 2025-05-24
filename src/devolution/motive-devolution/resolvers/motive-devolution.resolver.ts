import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {MotiveDevolutionService} from '../services/motive-devolution.service'
import {MotiveDevolution} from '../entities/motive-devolution.entity'
import {CreateMotiveDevolutionInput} from '../dto/create-motive-devolution.input'
import {UpdateMotiveDevolutionInput} from '../dto/update-motive-devolution.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {MotiveDevolutionInput} from '../dto/motive-devolution.input'

@Resolver(() => MotiveDevolution)
export class MotiveDevolutionResolver {
  constructor(private readonly motiveDevolutionService: MotiveDevolutionService) {}

  @Mutation(() => MotiveDevolutionInput)
  async createMotiveDevolution(
    @Args('motiveDevolution') createMotiveDevolutionInput: CreateMotiveDevolutionInput
  ): Promise<MotiveDevolutionInput> {
    return await this.motiveDevolutionService.createMotiveDevolution(createMotiveDevolutionInput)
  }

  @Query(() => [MotiveDevolutionInput])
  async findAllMotiveDevolution() {
    return await this.motiveDevolutionService.findAll()
  }

  @Query(() => MotiveDevolutionInput)
  async findOneMotiveDevolution(
    @Args('id', {type: () => Int}) id: number
  ): Promise<MotiveDevolutionInput> {
    return await this.motiveDevolutionService.findOne(id)
  }

  @Mutation(() => UpdateResultDto)
  async updateMotiveDevolution(
    @Args('motiveDevolution') updateMotiveDevolutionInput: UpdateMotiveDevolutionInput
  ): Promise<UpdateResultDto> {
    return await this.motiveDevolutionService.update(
      updateMotiveDevolutionInput.id_motive_devolution,
      updateMotiveDevolutionInput
    )
  }

  @Mutation(() => UpdateResultDto)
  async removeMotiveDevolution(
    @Args('id', {type: () => Int}) id: number
  ): Promise<UpdateResultDto> {
    return await this.motiveDevolutionService.deleteById(id)
  }
}
