import {Field, ID, ObjectType} from '@nestjs/graphql'
import {IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString} from 'class-validator'
import {BaseDto} from '@/common/domain/dto/base.abstract.dto'

@ObjectType()
export class ComboInput extends BaseDto {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  id_combo: number

  @IsString()
  @IsNotEmpty()
  @Field(() => String)
  name: string

  @IsString()
  @IsNotEmpty()
  @Field(() => String)
  description: string

  @IsOptional()
  @IsString()
  @Field(() => String)
  image_url?: string

  @IsOptional()
  @IsBoolean()
  @Field(() => String)
  available: boolean

  @IsNumber()
  @Field(() => Number)
  real_price: number

  @IsNumber()
  @Field(() => Number)
  price: number

  // @IsArray()
  // @IsOptional()
  // combo_product: DeepPartial<ComboProductDto[]>
}
