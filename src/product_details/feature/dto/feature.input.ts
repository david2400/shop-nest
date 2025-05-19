import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {Field, Int, ObjectType} from '@nestjs/graphql'
import {IsNotEmpty, IsNumber, IsString} from 'class-validator'

@ObjectType()
export class FeatureInput extends BaseDto {
  @IsString()
  @IsNotEmpty()
  @Field(() => String, {description: 'Ruta de la categoria categoria'})
  name: string

  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int)
  unit_id: number
}
