import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {InputType, Field} from '@nestjs/graphql'
import {IsEmail, IsNotEmpty, IsNumberString, IsString} from 'class-validator'

@InputType()
export class CreateSupplierInput extends BaseDto {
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
}
