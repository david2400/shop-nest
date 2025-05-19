import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {Field, InputType, Int} from '@nestjs/graphql'
import {IsNotEmpty, IsNumber, IsString} from 'class-validator'

@InputType()
export class CreateFeatureInput extends BaseDto {
  @IsString()
  @IsNotEmpty()
  @Field(() => String, {description: 'Ruta de la categoria categoria'})
  name: string

  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int)
  unit_id: number
}
