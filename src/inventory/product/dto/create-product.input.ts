import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {InputType, Int, Field, Float} from '@nestjs/graphql'
import {
  IsBoolean,
  IsDecimal,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator'

@InputType()
export class CreateProductInput extends BaseDto {
  @IsString()
  @IsNotEmpty()
  @Field(() => String, {description: 'Nombre del producto'})
  name: string

  @IsString()
  @IsNotEmpty()
  @Field(() => String, {description: 'Nombre de la marca'})
  description: string

  @IsInt()
  @Min(1)
  @Field(() => Int, {description: 'Nombre de la marca'})
  stock: number

  @IsDecimal()
  @Field(() => Float, {description: 'Nombre de la marca'})
  real_price: number

  @IsDecimal()
  @Field(() => Float, {description: 'Nombre de la marca'})
  unit_price: number

  @IsDecimal()
  @Field(() => Float, {description: 'Nombre de la marca'})
  length: number

  @IsDecimal()
  @Field(() => Float, {description: 'Nombre de la marca'})
  width: number

  @IsDecimal()
  @Field(() => Float, {description: 'Nombre de la marca'})
  height: number

  @IsDecimal()
  @Field(() => Float, {description: 'Nombre de la marca'})
  weight: number

  @IsOptional()
  @IsString()
  @Field(() => String, {description: 'Nombre de la marca'})
  image_url?: string

  @IsBoolean()
  @Field(() => Boolean, {description: 'Nombre de la marca'})
  available: boolean

  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int, {description: 'Nombre de la marca'})
  brand_id: number

  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int, {description: 'Nombre de la marca'})
  category_id: number

  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int, {description: 'Nombre de la marca'})
  subcategory_id: number

  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int, {description: 'Nombre de la marca'})
  supplier_id: number
}
