import {Field, ID, ObjectType} from '@nestjs/graphql'
import {IsNumber, IsOptional, IsString} from 'class-validator'
import {BaseDto} from '@/common/domain/dto/base.abstract.dto'

@ObjectType()
export class BrandInput extends BaseDto {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_brand: number

  @IsString()
  @IsOptional()
  @Field(() => String, {nullable: true, description: 'Nombre de la marca'})
  name: string

  // @ValidateNested()
  // @IsArray()
  // @IsOptional()
  // products: UpdateProductInput[]
}
