import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {Field, ID, Int, ObjectType} from '@nestjs/graphql'
import {IsNumber, IsOptional, IsString} from 'class-validator'
// import {CategoryInput} from '../../category/dto/category.input'

@ObjectType()
export class SubcategoryInput extends BaseDto {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_subcategory: number

  @IsString()
  @Field(() => String, {description: 'Nombre de la marca'})
  name: string

  @IsString()
  @Field(() => String, {description: 'Nombre de la marca'})
  slug: string

  @IsNumber()
  @IsOptional()
  @Field(() => Int)
  category_id: number

  // @ValidateNested()
  // @IsArray()
  // @IsOptional()
  // category: CategoryInput[]
}
