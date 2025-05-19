import {Field, ID, Int, ObjectType} from '@nestjs/graphql'
import {DeepPartial} from 'typeorm'
import {
  IsArray,
  IsDecimal,
  IsNotEmpty,
  IsNumber,
  IsNumberString,
  IsOptional,
  ValidateNested,
} from 'class-validator'
import {UpdateProductComboInput} from '@/src/inventory/product-combos/dto/update-product-combo.input'
import {BaseDto} from '@/common/domain/dto/base.abstract.dto'

@ObjectType()
export class OrderInput extends BaseDto {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_order: number

  @IsNumberString()
  @Field(() => Int)
  complementary_order: string

  @IsNotEmpty()
  state: string

  @IsDecimal()
  total: number

  @ValidateNested()
  @IsArray()
  @IsOptional()
  producto_order?: DeepPartial<UpdateProductComboInput[]>
}
