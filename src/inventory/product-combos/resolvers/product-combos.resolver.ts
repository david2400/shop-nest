import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {ProductCombosService} from '../services/product-combos.service'
import {ProductCombo} from '../entities/product-combo.entity'
// import {CreateProductComboInput} from '../dto/create-product-combo.input'
import {UpdateProductComboInput} from '../dto/update-product-combo.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => ProductCombo)
export class ProductCombosResolver {
  constructor(private readonly productCombosService: ProductCombosService) {}

  // @Mutation(() => ProductCombo)
  // async createProductCombo(
  //   @Args('createProductComboInput') createProductComboInput: CreateProductComboInput
  // ) {
  //   return await this.productCombosService.create(createProductComboInput)
  // }

  @Query(() => [ProductCombo])
  async findAllProductCombo() {
    return await this.productCombosService.findAll()
  }

  @Query(() => ProductCombo)
  async findOneProductCombo(@Args('id', {type: () => Int}) id: number) {
    return await this.productCombosService.findOne(id)
  }

  @Mutation(() => UpdateResultDto)
  async updateProductCombo(
    @Args('productCombo') updateProductComboInput: UpdateProductComboInput
  ): Promise<UpdateResultDto> {
    return await this.productCombosService.update(
      updateProductComboInput.id_product_combo,
      updateProductComboInput
    )
  }

  @Mutation(() => UpdateResultDto)
  async removeProductCombo(@Args('id', {type: () => Int}) id: number): Promise<UpdateResultDto> {
    return await this.productCombosService.deleteById(id)
  }
}
