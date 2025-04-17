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
  // createProductCombo(
  //   @Args('createProductComboInput') createProductComboInput: CreateProductComboInput
  // ) {
  //   return this.productCombosService.create(createProductComboInput)
  // }

  @Query(() => [ProductCombo])
  findAllProductCombo() {
    return this.productCombosService.findAll()
  }

  @Query(() => ProductCombo)
  findOneProductCombo(@Args('id', {type: () => Int}) id: number) {
    return this.productCombosService.findOne(id)
  }

  @Mutation(() => ProductCombo)
  updateProductCombo(@Args('productCombo') updateProductComboInput: UpdateProductComboInput) {
    return this.productCombosService.update(
      updateProductComboInput.id_product_combo,
      updateProductComboInput
    )
  }

  @Mutation(() => UpdateResultDto)
  removeProductCombo(@Args('id', {type: () => Int}) id: number) {
    return this.productCombosService.delete(id)
  }
}
