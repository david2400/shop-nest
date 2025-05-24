import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {SupplierService} from '../services/supplier.service'
import {Supplier} from '../entities/supplier.entity'
import {CreateSupplierInput} from '../dto/create-supplier.input'
import {UpdateSupplierInput} from '../dto/update-supplier.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => Supplier)
export class SupplierResolver {
  constructor(private readonly supplierService: SupplierService) {}

  @Mutation(() => Supplier)
  async createSupplier(@Args('supplier') createSupplierInput: CreateSupplierInput) {
    return await this.supplierService.create(createSupplierInput)
  }

  @Query(() => [Supplier])
  async findAllSupplier() {
    return await this.supplierService.findAll()
  }

  @Query(() => Supplier)
  async findOneSupplier(@Args('id', {type: () => Int}) id: number) {
    return await this.supplierService.findOne(id)
  }

  @Mutation(() => UpdateResultDto)
  async updateSupplier(
    @Args('updateSupplierInput') updateSupplierInput: UpdateSupplierInput
  ): Promise<UpdateResultDto> {
    return await this.supplierService.update(updateSupplierInput.id_supplier, updateSupplierInput)
  }

  @Mutation(() => UpdateResultDto)
  async removeSupplier(@Args('id', {type: () => Int}) id: number): Promise<UpdateResultDto> {
    return await this.supplierService.deleteById(id)
  }
}
