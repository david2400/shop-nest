import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {BrandService} from '../services/brand.service'
import {CreateBrandInput} from '../dto/create-brand.input'
import {UpdateBrandInput} from '../dto/update-brand.input'
import {Brand} from '../entities/brand.entity'

@Resolver(() => Brand)
export class BrandResolver {
  constructor(private readonly brandService: BrandService) {}

  @Mutation(() => Brand)
  createBrand(@Args('brand') createBrandInput: CreateBrandInput) {
    return this.brandService.createBrand(createBrandInput)
  }

  @Query(() => [Brand])
  findAllBrands() {
    return this.brandService.findAll()
  }

  @Query(() => Brand)
  findOneBrand(@Args('id', {type: () => Int}) id: number) {
    return this.brandService.findOne(id)
  }

  @Mutation(() => Brand)
  updateBrand(@Args('brand') updateBrandInput: UpdateBrandInput) {
    return this.brandService.update(updateBrandInput.id_brand, updateBrandInput)
  }

  @Mutation(() => Brand)
  removeBrand(@Args('id', {type: () => Int}) id: number) {
    return this.brandService.delete(id)
  }
}
