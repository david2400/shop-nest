import {Field, ID, InputType} from '@nestjs/graphql'
import {IsArray, IsNumber, IsOptional, IsString, ValidateNested} from 'class-validator'
import {UpdateProductInput} from '@/src/inventory/product/dto/update-product.input'
import {BaseDto} from '@/common/domain/dto/base.abstract.dto'

@InputType()
export class BrandInput extends BaseDto {
  @IsNumber()
  @IsOptional()
  @Field(() => ID, {nullable: true})
  readonly id_brand: number

  @IsString()
  @IsOptional()
  @Field(() => String, {nullable: true, description: 'Nombre de la marca'})
  name: string

  @ValidateNested()
  @IsArray()
  @IsOptional()
  products: UpdateProductInput[]
}
