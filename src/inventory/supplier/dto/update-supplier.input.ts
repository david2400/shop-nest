import {InputType, Field, Int, PartialType} from '@nestjs/graphql'
import {IsOptional, IsUUID} from 'class-validator'
import {CreateSupplierInput} from './create-supplier.input'

@InputType()
export class UpdateSupplierInput extends PartialType(CreateSupplierInput) {
  @IsUUID()
  @IsOptional()
  @Field(() => Int)
  id_supplier: number
}
