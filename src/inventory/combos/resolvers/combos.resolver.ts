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
  //   return await this.combosService.create(createComboInput)
  // }

  @Query(() => [Combo])
  async findAllCombo() {
    return await this.combosService.findAll()
  }

  @Query(() => Combo)
  async findOneCombo(@Args('id', {type: () => Int}) id: number) {
    return await this.combosService.findOne(id)
  }

  @Mutation(() => UpdateResultDto)
  async updateCombo(
    @Args('updateComboInput') updateComboInput: UpdateComboInput
  ): Promise<UpdateResultDto> {
    return await this.combosService.update(updateComboInput.id_combo, updateComboInput)
  }

  @Mutation(() => UpdateResultDto)
  async removeCombo(@Args('id', {type: () => Int}) id: number): Promise<UpdateResultDto> {
    return await this.combosService.deleteById(id)
  }
}
