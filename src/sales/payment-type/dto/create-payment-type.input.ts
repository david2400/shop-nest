import {InputType, Field} from '@nestjs/graphql'
import {IsNotEmpty, IsString} from 'class-validator'
import {BaseDto} from '@/common/domain/dto/base.abstract.dto'

@InputType()
export class CreatePaymentTypeInput extends BaseDto {
  @IsString()
  @IsNotEmpty()
  @Field(() => String, {description: 'Nombre de la marca'})
  name: string
}
