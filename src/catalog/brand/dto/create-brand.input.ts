import {Field, InputType} from '@nestjs/graphql'
import {IsNotEmpty, IsString} from 'class-validator'
import {BaseDto} from '@/common/domain/dto/base.abstract.dto'

@InputType()
export class CreateBrandInput extends BaseDto {
  @IsString()
  @IsNotEmpty()
  @Field(() => String, {description: 'Nombre de la marca'})
  name: string
}
