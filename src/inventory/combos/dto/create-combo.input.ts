import {InputType} from '@nestjs/graphql'
import {IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString} from 'class-validator'
import {BaseDto} from '@/common/domain/dto/base.abstract.dto'

@InputType()
export class CreateComboInput extends BaseDto {
  @IsString()
  @IsNotEmpty()
  name: string

  @IsString()
  @IsNotEmpty()
  description: string

  @IsOptional()
  @IsString()
  image_url?: string

  @IsOptional()
  @IsBoolean()
  available: boolean

  @IsNumber()
  real_price: number

  @IsNumber()
  price: number

  // @IsArray()
  // @IsOptional()
  // combo_product: DeepPartial<ComboProductDto[]>
}
