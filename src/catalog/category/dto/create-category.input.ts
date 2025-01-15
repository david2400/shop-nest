import {InputType, Field} from '@nestjs/graphql'
import {IsNotEmpty, IsString} from 'class-validator'
import {BaseDto} from '@/common/domain/dto/base.abstract.dto'

@InputType()
export class CreateCategoryInput extends BaseDto {
  @IsString()
  @IsNotEmpty()
  @Field(() => String, {description: 'Nombre de la categoria'})
  name: string

  @IsString()
  @IsNotEmpty()
  @Field(() => String, {description: 'Ruta de la categoria categoria'})
  slug: string
}
