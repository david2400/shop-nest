import {PartialType} from '@nestjs/mapped-types'
import {InputType} from '@nestjs/graphql'
import {IsArray, IsOptional, ValidateNested} from 'class-validator'
import {UpdateBrandInput} from './update-brand.input'
import {UpdateProductInput} from '@/src/inventory/product/dto/update-product.input'

@InputType()
export class BrandInput extends PartialType(UpdateBrandInput) {
  @ValidateNested()
  @IsArray()
  @IsOptional()
  products: UpdateProductInput[]
}
