import {Field, ID, Int, ObjectType} from '@nestjs/graphql'
import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {IsDate, IsNotEmpty, IsNumber, IsOptional, IsString} from 'class-validator'

@ObjectType()
export class DispatchProductInput extends BaseDto {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_dispatch_product: number

  @IsString()
  @IsNotEmpty()
  @Field(() => String, {description: 'Ruta de la categoria categoria'})
  guide_number: string

  @IsString()
  @IsNotEmpty({message: 'La direccion es obligatoria'})
  @Field(() => String, {description: 'Direccion de entrega'})
  address: string

  @IsOptional()
  @IsDate({message: 'Ingrese una fecha valida'})
  @Field(() => Date, {description: 'Fecha estimada de entrega'})
  estimated_delivery_date: Date

  @IsOptional()
  @IsDate({message: 'Ingrese una fecha valida'})
  @Field(() => Date, {description: 'Fecha real de entrega'})
  real_delivery_date: Date

  @IsString()
  @IsNotEmpty({message: 'La direccion es obligatoria'})
  @Field(() => String, {description: 'Direccion de entrega'})
  deparment_origin: string

  @IsString()
  @IsNotEmpty({message: 'La direccion es obligatoria'})
  @Field(() => String, {description: 'Direccion de entrega'})
  city_origin: string

  @IsString()
  @IsNotEmpty({message: 'La direccion es obligatoria'})
  @Field(() => String, {description: 'Direccion de entrega'})
  deparment_destination: string

  @IsString()
  @IsNotEmpty({message: 'La direccion es obligatoria'})
  @Field(() => String, {description: 'Direccion de entrega'})
  city_destination: string

  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int, {description: 'Ruta de la categoria categoria'})
  order_id: number
}
