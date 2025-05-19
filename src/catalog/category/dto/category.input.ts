import {Field, ID, ObjectType} from '@nestjs/graphql'
import {IsArray, IsNumber, IsOptional, IsString, ValidateNested} from 'class-validator'
import {UpdateSubcategoryInput} from '../../subcategory/dto/update-subcategory.input'
import {UpdateProductInput} from '@/src/inventory/product/dto/update-product.input'
import {BaseDto} from '@/common/domain/dto/base.abstract.dto'

@ObjectType()
export class CategoryInput extends BaseDto {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_category: number

  @IsString()
  @Field(() => String, {description: 'Nombre de la marca'})
  name: string

  @IsString()
  @Field(() => String, {description: 'Nombre de la marca'})
  slug: string

  @ValidateNested()
  @IsArray()
  @IsOptional()
  subcategories?: UpdateSubcategoryInput[]

  @ValidateNested()
  @IsArray()
  @IsOptional()
  products?: UpdateProductInput[]
}
