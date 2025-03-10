import {Resolver, Query, Mutation, Args} from '@nestjs/graphql'
import {TypeProductService} from '../services/type_product.service'
import {CreateTypeProductInput} from '../dto/create-type_product.input'
import {UpdateTypeProductInput} from '../dto/update-type_product.input'

@Resolver('TypeProduct')
export class TypeProductResolver {
  constructor(private readonly typeProductService: TypeProductService) {}

  @Mutation('createTypeProduct')
  create(@Args('createTypeProductInput') createTypeProductInput: CreateTypeProductInput) {
    return this.typeProductService.create(createTypeProductInput)
  }

  @Query('typeProduct')
  findAll() {
    return this.typeProductService.findAll()
  }

  @Query('typeProduct')
  findOne(@Args('id') id: number) {
    return this.typeProductService.findOne(id)
  }

  @Mutation('updateTypeProduct')
  update(@Args('updateTypeProductInput') updateTypeProductInput: UpdateTypeProductInput) {
    return this.typeProductService.update(updateTypeProductInput.id, updateTypeProductInput)
  }

  @Mutation('removeTypeProduct')
  remove(@Args('id') id: number) {
    return this.typeProductService.remove(id)
  }
}
