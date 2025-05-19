import {Field, ID, ObjectType} from '@nestjs/graphql'
import {IsArray, IsNumber, IsOptional, IsString, ValidateNested} from 'class-validator'
import {OrderDevolutionInput} from '../../order-devolution/dto/order-devolution.input'
import {BaseDto} from '@/common/domain/dto/base.abstract.dto'

@ObjectType()
export class MotiveDevolutionInput extends BaseDto {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_motive_devolution: number

  @IsOptional()
  @IsString()
  @Field(() => String, {description: 'Nombre de la marca'})
  name: string

  @ValidateNested()
  @IsArray()
  @IsOptional()
  @Field(() => [OrderDevolutionInput], {description: 'Nombre de la marca'})
  order_devolution?: OrderDevolutionInput[]
}
