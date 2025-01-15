import {InputType, PartialType} from '@nestjs/graphql'
import {IsArray, IsOptional, ValidateNested} from 'class-validator'
import {UpdateCategoryInput} from './update-category.input'
import {UpdateSubcategoryInput} from '../../subcategory/dto/update-subcategory.input'
import {UpdateProductInput} from '@/src/inventory/product/dto/update-product.input'

@InputType()
export class CategoryInput extends PartialType(UpdateCategoryInput) {
  @ValidateNested()
  @IsArray()
  @IsOptional()
  subcategories: UpdateSubcategoryInput[]

  @ValidateNested()
  @IsArray()
  @IsOptional()
  products: UpdateProductInput[]
}
