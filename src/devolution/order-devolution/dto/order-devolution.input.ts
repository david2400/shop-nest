import {Field, Int, ObjectType} from '@nestjs/graphql'
import {IsArray, IsNumber, IsOptional, IsString, ValidateNested} from 'class-validator'
import {MotiveDevolutionInput} from '../../motive-devolution/dto/motive-devolution.input'

@ObjectType()
export class OrderDevolutionInput {
  @IsNumber()
  @IsOptional()
  @Field(() => Int)
  readonly id_order_devolution: number

  @IsString()
  @Field(() => String, {description: 'Nombre de la marca'})
  observation: string

  @IsString()
  @Field(() => String, {description: 'Estado de la orden'})
  state: string

  @IsNumber()
  @IsOptional()
  @Field(() => Int)
  motive_devolution_id: number

  @ValidateNested()
  @IsArray()
  @IsOptional()
  motive_devolution?: MotiveDevolutionInput[]

  @IsNumber()
  @IsOptional()
  @Field(() => Int)
  order_id: number
}
