import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {CombosService} from '../services/combos.service'
import {Combo} from '../entities/combo.entity'
// import {CreateComboInput} from '../dto/create-combo.input'
import {UpdateComboInput} from '../dto/update-combo.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => Combo)
export class CombosResolver {
  constructor(private readonly combosService: CombosService) {}

  // @Mutation(() => Combo)
  // createCombo(@Args('createComboInput') createComboInput: CreateComboInput) {
  //   return this.combosService.create(createComboInput)
  // }

  @Query(() => [Combo])
  findAllCombo() {
    return this.combosService.findAll()
  }

  @Query(() => Combo)
  findOneCombo(@Args('id', {type: () => Int}) id: number) {
    return this.combosService.findOne(id)
  }

  @Mutation(() => Combo)
  updateCombo(@Args('updateComboInput') updateComboInput: UpdateComboInput) {
    return this.combosService.update(updateComboInput.id_combo, updateComboInput)
  }

  @Mutation(() => UpdateResultDto)
  removeCombo(@Args('id', {type: () => Int}) id: number) {
    return this.combosService.delete(id)
  }
}
