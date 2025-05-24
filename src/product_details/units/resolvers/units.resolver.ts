import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {UnitsService} from '../services/units.service'
import {CreateUnitInput} from '../dto/create-unit.input'
import {UpdateUnitInput} from '../dto/update-unit.input'
import {Unit} from '../entities/unit.entity'
import {UnitInput} from '../dto/unit.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => Unit)
export class UnitsResolver {
  constructor(private readonly unitsService: UnitsService) {}

  @Mutation(() => UnitInput)
  async create(@Args('unit') createUnitInput: CreateUnitInput): Promise<UnitInput> {
    return await this.unitsService.create(createUnitInput)
  }

  @Query(() => [UnitInput])
  async findAll(): Promise<UnitInput[]> {
    return await this.unitsService.findAll()
  }

  @Query(() => UnitInput)
  async findOne(@Args('id', {type: () => Int}) id: number): Promise<UnitInput> {
    return await this.unitsService.findOne(id)
  }

  @Mutation(() => UpdateResultDto)
  async update(@Args('unit') updateUnitInput: UpdateUnitInput): Promise<UpdateResultDto> {
    return await this.unitsService.update(updateUnitInput.id_unit, updateUnitInput)
  }

  @Mutation(() => UpdateResultDto)
  async remove(@Args('id', {type: () => Int}) id: number): Promise<UpdateResultDto> {
    return await this.unitsService.deleteById(id)
  }
}
