import {Field, InputType} from '@nestjs/graphql'
import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {IsNotEmpty, IsString} from 'class-validator'

@InputType()
export class CreateDispatchProductInput extends BaseDto {
  @IsString()
  @IsNotEmpty()
  @Field(() => String, {description: 'Ruta de la categoria categoria'})
  guide_number: string
}
