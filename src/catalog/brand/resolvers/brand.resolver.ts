import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {BrandService} from '../services/brand.service'
import {CreateBrandInput} from '../dto/create-brand.input'
import {UpdateBrandInput} from '../dto/update-brand.input'
import {Brand} from '../entities/brand.entity'
import {BrandInput} from '../dto/brand.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => Brand)
export class BrandResolver {
  constructor(private readonly brandService: BrandService) {}

  @Mutation(() => Brand)
  createBrand(@Args('brand') createBrandInput: CreateBrandInput): Promise<BrandInput> {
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

  @Mutation(() => UpdateResultDto)
  removeBrand(@Args('id', {type: () => Int}) id: number) {
    console.log(id)
    return this.brandService.delete(id)
  }

  @Mutation(() => Brand)
  async restoreBrand(@Args('id', {type: () => Int}) id: number): Promise<BrandInput> {
    return this.brandService.restore(id)
  }
}
