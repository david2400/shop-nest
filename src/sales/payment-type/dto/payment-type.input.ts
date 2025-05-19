import {Field, ID, ObjectType} from '@nestjs/graphql'
import {IsNotEmpty, IsNumber, IsOptional, IsString} from 'class-validator'
import {BaseDto} from '@/common/domain/dto/base.abstract.dto'

@ObjectType()
export class PaymentTypeInput extends BaseDto {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_payment_type: number

  @IsString()
  @IsNotEmpty()
  @Field(() => String, {description: 'Nombre de la marca'})
  name: string
}
