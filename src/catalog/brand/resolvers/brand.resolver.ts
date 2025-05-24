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

  @Mutation(() => BrandInput)
  async createBrand(@Args('brand') createBrandInput: CreateBrandInput): Promise<BrandInput> {
    return await this.brandService.createBrand(createBrandInput)
  }

  @Query(() => [BrandInput])
  async findAllBrands() {
    return await this.brandService.findAll()
  }

  @Query(() => BrandInput)
  async findOneBrand(@Args('id', {type: () => Int}) id: number): Promise<BrandInput> {
    return await this.brandService.findOne(id)
  }

  @Mutation(() => UpdateResultDto)
  async updateBrand(@Args('brand') updateBrandInput: UpdateBrandInput): Promise<UpdateResultDto> {
    return await this.brandService.update(updateBrandInput.id_brand, updateBrandInput)
  }

  @Mutation(() => UpdateResultDto)
  async removeBrand(@Args('id', {type: () => Int}) id: number): Promise<UpdateResultDto> {
    return await this.brandService.deleteById(id)
  }

  @Mutation(() => BrandInput)
  async restoreBrand(@Args('id', {type: () => Int}) id: number): Promise<BrandInput> {
    return await this.brandService.restoreById(id)
  }
}
