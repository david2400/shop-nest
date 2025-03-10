import {Resolver, Query, Mutation, Args} from '@nestjs/graphql'
import {UnitsService} from '../services/units.service'
import {CreateUnitInput} from '../dto/create-unit.input'
import {UpdateUnitInput} from '../dto/update-unit.input'

@Resolver('Unit')
export class UnitsResolver {
  constructor(private readonly unitsService: UnitsService) {}

  @Mutation('createUnit')
  create(@Args('createUnitInput') createUnitInput: CreateUnitInput) {
    return this.unitsService.create(createUnitInput)
  }

  @Query('units')
  findAll() {
    return this.unitsService.findAll()
  }

  @Query('unit')
  findOne(@Args('id') id: number) {
    return this.unitsService.findOne(id)
  }

  @Mutation('updateUnit')
  update(@Args('updateUnitInput') updateUnitInput: UpdateUnitInput) {
    return this.unitsService.update(updateUnitInput.id, updateUnitInput)
  }

  @Mutation('removeUnit')
  remove(@Args('id') id: number) {
    return this.unitsService.remove(id)
  }
}
