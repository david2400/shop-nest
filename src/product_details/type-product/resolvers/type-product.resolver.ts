import {Resolver, Query, Mutation, Args} from '@nestjs/graphql'
import {TypeProductService} from '../services/type-product.service'
import {CreateTypeProductInput} from '../dto/create-type-product.input'
import {UpdateTypeProductInput} from '../dto/update-type-product.input'
import {TypeProductInput} from '../dto/type-product.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver()
export class TypeProductResolver {
  constructor(private readonly typeProductService: TypeProductService) {}

  @Mutation(() => TypeProductInput)
  async createTypeProduct(
    @Args('typeProduct') createTypeProductInput: CreateTypeProductInput
  ): Promise<TypeProductInput> {
    return await this.typeProductService.createTypeProduct(createTypeProductInput)
  }

  @Query(() => [TypeProductInput])
  async findAllTypeProduct(): Promise<TypeProductInput[]> {
    return await this.typeProductService.findAll()
  }

  @Query(() => TypeProductInput)
  async findOneTypeProduct(@Args('id') id: number): Promise<TypeProductInput> {
    return await this.typeProductService.findOne(id)
  }

  @Mutation(() => UpdateResultDto)
  async updateTypeProduct(
    @Args('typeProduct') updateTypeProductInput: UpdateTypeProductInput
  ): Promise<UpdateResultDto> {
    return await this.typeProductService.updateTypeProduct(
      updateTypeProductInput.id_type_product,
      updateTypeProductInput
    )
  }

  @Mutation(() => UpdateResultDto)
  async removeTypeProduct(@Args('id') id: number): Promise<UpdateResultDto> {
    return await this.typeProductService.deleteTypeProduct(id)
  }
}
