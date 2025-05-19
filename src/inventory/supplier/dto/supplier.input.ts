import {Field, Int, ObjectType} from '@nestjs/graphql'
import {DeepPartial} from 'typeorm'
import {
  IsArray,
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsNumberString,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator'
import {ProductInput} from '../../product/dto/product.input'
import {BaseDto} from '@/common/domain/dto/base.abstract.dto'

@ObjectType()
export class SupplierInput extends BaseDto {
  @IsNumber()
  @IsOptional()
  @Field(() => Int)
  id_supplier: number

  @IsString()
  @IsNotEmpty()
  @Field(() => String)
  name: string

  @IsNumberString()
  @IsNotEmpty()
  @Field(() => String)
  phone: string

  @IsString()
  @IsNotEmpty()
  @Field(() => String)
  address: string

  @IsEmail()
  @IsNotEmpty()
  @Field(() => String)
  email: string

  @ValidateNested()
  @IsArray()
  @IsOptional()
  products?: DeepPartial<ProductInput[]>
}
