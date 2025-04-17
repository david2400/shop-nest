import {InputType, Field, Int, PartialType} from '@nestjs/graphql'
import {IsOptional, IsNumber} from 'class-validator'
import {CreateSupplierInput} from './create-supplier.input'

@InputType()
export class UpdateSupplierInput extends PartialType(CreateSupplierInput) {
  @IsNumber()
  @IsOptional()
  @Field(() => Int)
  id_supplier: number
}
