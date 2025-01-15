import {InputType, PartialType} from '@nestjs/graphql'
import {DeepPartial} from 'typeorm'
import {IsArray, IsOptional, ValidateNested} from 'class-validator'
import {ProductInput} from '../../product/dto/product.input'
import {UpdateSupplierInput} from './update-supplier.input'

@InputType()
export class SupplierInput extends PartialType(UpdateSupplierInput) {
  @ValidateNested()
  @IsArray()
  @IsOptional()
  products?: DeepPartial<ProductInput[]>
}
